#include "statcalc.h"

#include <math.h>
#include <stdlib.h>

static int compare_double(const void *left, const void *right) {
    double a = *(const double *)left;
    double b = *(const double *)right;
    return (a > b) - (a < b);
}

void sort_values(double *values, size_t count) {
    qsort(values, count, sizeof(*values), compare_double);
}

double percentile_sorted(const double *sorted, size_t count, double p) {
    if (count == 0) return NAN;
    if (count == 1) return sorted[0];
    if (p <= 0.0) return sorted[0];
    if (p >= 1.0) return sorted[count - 1];

    double position = p * (double)(count - 1);
    size_t lower = (size_t)position;
    double fraction = position - (double)lower;
    return sorted[lower] * (1.0 - fraction) + sorted[lower + 1] * fraction;
}

int calculate_statistics(const double *values, size_t count, Statistics *result) {
    if (!values || !result || count == 0) return 0;

    double *sorted = malloc(count * sizeof(*sorted));
    if (!sorted) return 0;
    for (size_t i = 0; i < count; i++) sorted[i] = values[i];
    sort_values(sorted, count);

    double sum = 0.0;
    for (size_t i = 0; i < count; i++) sum += sorted[i];
    double mean = sum / (double)count;

    double sum_squared = 0.0;
    double sum_absolute = 0.0;
    for (size_t i = 0; i < count; i++) {
        double difference = sorted[i] - mean;
        sum_squared += difference * difference;
        sum_absolute += fabs(difference);
    }

    result->minimum = sorted[0];
    result->maximum = sorted[count - 1];
    result->mean = mean;
    result->median = percentile_sorted(sorted, count, 0.5);
    result->q1 = percentile_sorted(sorted, count, 0.25);
    result->q3 = percentile_sorted(sorted, count, 0.75);
    result->range = result->maximum - result->minimum;
    result->iqr = result->q3 - result->q1;
    result->population_variance = sum_squared / (double)count;
    result->sample_variance = count > 1 ? sum_squared / (double)(count - 1) : NAN;
    result->population_stddev = sqrt(result->population_variance);
    result->sample_stddev = count > 1 ? sqrt(result->sample_variance) : NAN;
    result->mean_absolute_deviation = sum_absolute / (double)count;

    free(sorted);
    return 1;
}
