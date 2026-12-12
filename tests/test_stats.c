#include "statcalc.h"

#include <math.h>
#include <stdio.h>
#include <stdlib.h>

#define CHECK_CLOSE(actual, expected) \
    do { \
        if (fabs((actual) - (expected)) > 1e-9) { \
            fprintf(stderr, "FAIL: %s: got %.12g, expected %.12g\n", \
                    #actual, (double)(actual), (double)(expected)); \
            return 1; \
        } \
    } while (0)

int main(void) {
    double values[] = {2.0, 4.0, 4.0, 4.0, 5.0, 5.0, 7.0, 9.0};
    Statistics result;

    if (!calculate_statistics(values, 8, &result)) {
        fprintf(stderr, "FAIL: calculate_statistics returned false\n");
        return 1;
    }

    CHECK_CLOSE(result.minimum, 2.0);
    CHECK_CLOSE(result.maximum, 9.0);
    CHECK_CLOSE(result.mean, 5.0);
    CHECK_CLOSE(result.median, 4.5);
    CHECK_CLOSE(result.q1, 4.0);
    CHECK_CLOSE(result.q3, 5.5);
    CHECK_CLOSE(result.range, 7.0);
    CHECK_CLOSE(result.iqr, 1.5);
    CHECK_CLOSE(result.population_variance, 4.0);
    CHECK_CLOSE(result.sample_variance, 32.0 / 7.0);
    CHECK_CLOSE(result.population_stddev, 2.0);
    CHECK_CLOSE(result.mean_absolute_deviation, 1.5);

    puts("All known-answer tests passed.");
    return 0;
}
