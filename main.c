#include "statcalc.h"

#include <ctype.h>
#include <errno.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef enum {
    OUTPUT_TEXT,
    OUTPUT_CSV,
    OUTPUT_JSON
} OutputFormat;

static void print_help(FILE *out) {
    fprintf(out,
        "Usage: statcalc [OPTIONS] [NUMBER ...]\n\n"
        "Options:\n"
        "  --file PATH      Read numbers from a text or CSV file\n"
        "  --column N       Read column N from CSV (1-based, default: 1)\n"
        "  --all            Print all available statistics (default)\n"
        "  --csv            Print CSV output\n"
        "  --json           Print JSON output\n"
        "  --steps          Reserved for formula and working output\n"
        "  --help           Show this help\n"
        "  --version        Show the version\n");
}

static int append_value(double **values, size_t *count, size_t *capacity, double value) {
    if (*count == *capacity) {
        size_t next = *capacity ? *capacity * 2 : 32;
        double *grown = realloc(*values, next * sizeof(**values));
        if (!grown) return 0;
        *values = grown;
        *capacity = next;
    }
    (*values)[(*count)++] = value;
    return 1;
}

static int parse_number(const char *text, double *value) {
    char *end;
    errno = 0;
    *value = strtod(text, &end);
    while (*end && isspace((unsigned char)*end)) end++;
    return end != text && *end == '\0' && errno != ERANGE;
}

int read_csv_column(const char *path, size_t column, double **values, size_t *count) {
    FILE *file = fopen(path, "r");
    if (!file) {
        fprintf(stderr, "statcalc: cannot open '%s'\n", path);
        return 0;
    }

    size_t capacity = 0;
    char line[4096];
    while (fgets(line, sizeof(line), file)) {
        char *p = line;
        size_t current = 1;
        char *field = p;

        while (*p && *p != '\n') {
            if (*p == ',') {
                *p = '\0';
                if (current == column) {
                    char *start = field;
                    while (*start && isspace((unsigned char)*start)) start++;
                    double value;
                    if (parse_number(start, &value) &&
                        !append_value(values, count, &capacity, value)) {
                        fclose(file);
                        return 0;
                    }
                }
                field = p + 1;
                current++;
            }
            p++;
        }

        if (current == column) {
            *p = '\0';
            char *start = field;
            while (*start && isspace((unsigned char)*start)) start++;
            char *end = start + strlen(start);
            while (end > start && isspace((unsigned char)end[-1])) end--;
            *end = '\0';
            double value;
            if (parse_number(start, &value) &&
                !append_value(values, count, &capacity, value)) {
                fclose(file);
                return 0;
            }
        }
    }

    if (ferror(file)) {
        fclose(file);
        fprintf(stderr, "statcalc: error reading '%s'\n", path);
        return 0;
    }
    fclose(file);
    return 1;
}

int read_values(int argc, char **argv, double **values, size_t *count) {
    const char *file = NULL;
    size_t column = 1;
    size_t capacity = 32;
    *values = malloc(capacity * sizeof(**values));
    if (!*values) return 0;
    *count = 0;

    for (int i = 1; i < argc; i++) {
        if (strcmp(argv[i], "--file") == 0) {
            if (++i >= argc) {
                fprintf(stderr, "statcalc: --file requires a path\n");
                return 0;
            }
            file = argv[i];
        } else if (strcmp(argv[i], "--column") == 0) {
            if (++i >= argc) {
                fprintf(stderr, "statcalc: --column requires a number\n");
                return 0;
            }
            char *end;
            long parsed = strtol(argv[i], &end, 10);
            if (!*argv[i] || *end || parsed < 1) {
                fprintf(stderr, "statcalc: invalid column '%s'\n", argv[i]);
                return 0;
            }
            column = (size_t)parsed;
        } else if (argv[i][0] == '-' && argv[i][1] != '\0') {
            if (strcmp(argv[i], "--all") == 0 || strcmp(argv[i], "--csv") == 0 ||
                strcmp(argv[i], "--json") == 0 || strcmp(argv[i], "--steps") == 0 ||
                strcmp(argv[i], "--help") == 0 || strcmp(argv[i], "--version") == 0) {
                continue;
            }
            double value;
            if (!parse_number(argv[i], &value)) {
                fprintf(stderr, "statcalc: unknown option or invalid number '%s'\n", argv[i]);
                return 0;
            }
            if (*count == capacity) {
                capacity *= 2;
                double *grown = realloc(*values, capacity * sizeof(**values));
                if (!grown) return 0;
                *values = grown;
            }
            (*values)[(*count)++] = value;
        } else {
            double value;
            if (!parse_number(argv[i], &value)) {
                fprintf(stderr, "statcalc: invalid number '%s'\n", argv[i]);
                return 0;
            }
            if (*count == capacity) {
                capacity *= 2;
                double *grown = realloc(*values, capacity * sizeof(**values));
                if (!grown) return 0;
                *values = grown;
            }
            (*values)[(*count)++] = value;
        }
    }

    if (file) {
        double *file_values = NULL;
        size_t file_count = 0;
        if (!read_csv_column(file, column, &file_values, &file_count)) {
            free(*values);
            *values = NULL;
            return 0;
        }
        free(*values);
        *values = file_values;
        *count = file_count;
    } else if (*count == 0) {
        char token[128];
        size_t capacity = 32;
        free(*values);
        *values = malloc(capacity * sizeof(**values));
        if (!*values) return 0;
        *count = 0;

        while (scanf("%127s", token) == 1) {
            double value;
            if (!parse_number(token, &value)) {
                fprintf(stderr, "statcalc: invalid number '%s'\n", token);
                free(*values);
                *values = NULL;
                *count = 0;
                return 0;
            }
            if (!append_value(values, count, &capacity, value)) {
                free(*values);
                *values = NULL;
                *count = 0;
                return 0;
            }
        }
    }

    return 1;
}

static void print_text(const Statistics *s, size_t count) {
    printf("Sample size: %zu\n", count);
    printf("Minimum: %.10g\n", s->minimum);
    printf("Maximum: %.10g\n", s->maximum);
    printf("Mean: %.10g\n", s->mean);
    printf("Median: %.10g\n", s->median);
    printf("Q1: %.10g\n", s->q1);
    printf("Q3: %.10g\n", s->q3);
    printf("Range: %.10g\n", s->range);
    printf("IQR: %.10g\n", s->iqr);
    printf("Population variance: %.10g\n", s->population_variance);
    printf("Sample variance: %.10g\n", s->sample_variance);
    printf("Population standard deviation: %.10g\n", s->population_stddev);
    printf("Sample standard deviation: %.10g\n", s->sample_stddev);
    printf("Mean absolute deviation: %.10g\n", s->mean_absolute_deviation);
}

static void print_csv(const Statistics *s, size_t count) {
    printf("n,min,max,mean,median,q1,q3,range,iqr,population_variance,sample_variance,population_stddev,sample_stddev,mean_absolute_deviation\n");
    printf("%zu,%.15g,%.15g,%.15g,%.15g,%.15g,%.15g,%.15g,%.15g,%.15g,%.15g,%.15g,%.15g,%.15g\n",
        count, s->minimum, s->maximum, s->mean, s->median, s->q1, s->q3,
        s->range, s->iqr, s->population_variance, s->sample_variance,
        s->population_stddev, s->sample_stddev, s->mean_absolute_deviation);
}

static void print_json(const Statistics *s, size_t count) {
    printf("{\"n\":%zu,\"min\":%.15g,\"max\":%.15g,\"mean\":%.15g,"
           "\"median\":%.15g,\"q1\":%.15g,\"q3\":%.15g,\"range\":%.15g,"
           "\"iqr\":%.15g,\"populationVariance\":%.15g,\"sampleVariance\":%.15g,"
           "\"populationStdDev\":%.15g,\"sampleStdDev\":%.15g,"
           "\"meanAbsoluteDeviation\":%.15g}\n",
        count, s->minimum, s->maximum, s->mean, s->median, s->q1, s->q3,
        s->range, s->iqr, s->population_variance, s->sample_variance,
        s->population_stddev, s->sample_stddev, s->mean_absolute_deviation);
}

int main(int argc, char **argv) {
    OutputFormat format = OUTPUT_TEXT;
    int show_steps = 0;

    for (int i = 1; i < argc; i++) {
        if (strcmp(argv[i], "--help") == 0) {
            print_help(stdout);
            return 0;
        }
        if (strcmp(argv[i], "--version") == 0) {
            puts("statcalc 0.1");
            return 0;
        }
        if (strcmp(argv[i], "--csv") == 0) format = OUTPUT_CSV;
        if (strcmp(argv[i], "--json") == 0) format = OUTPUT_JSON;
        if (strcmp(argv[i], "--steps") == 0) show_steps = 1;
    }

    double *values = NULL;
    size_t count = 0;

    if (!read_values(argc, argv, &values, &count)) {
        free(values);
        return 1;
    }

    if (count == 0) {
        fprintf(stderr, "statcalc: no data supplied. Use --help for usage.\n");
        free(values);
        return 1;
    }

    Statistics stats;
    if (!calculate_statistics(values, count, &stats)) {
        fprintf(stderr, "statcalc: unable to calculate statistics\n");
        free(values);
        return 1;
    }

    if (show_steps) {
        fprintf(stderr, "statcalc: --steps formulas are not yet implemented\n");
    }

    if (format == OUTPUT_CSV) print_csv(&stats, count);
    else if (format == OUTPUT_JSON) print_json(&stats, count);
    else print_text(&stats, count);

    free(values);
    return 0;
}
