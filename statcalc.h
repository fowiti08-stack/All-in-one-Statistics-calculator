#ifndef STATCALC_H
#define STATCALC_H

#include <stddef.h>

typedef struct {
    double minimum;
    double maximum;
    double mean;
    double median;
    double q1;
    double q3;
    double range;
    double iqr;
    double population_variance;
    double sample_variance;
    double population_stddev;
    double sample_stddev;
    double mean_absolute_deviation;
} Statistics;

int read_values(int argc, char **argv, double **values, size_t *count);
int read_csv_column(const char *path, size_t column, double **values, size_t *count);
int calculate_statistics(const double *values, size_t count, Statistics *result);
double percentile_sorted(const double *sorted, size_t count, double p);
void sort_values(double *values, size_t count);

#endif
