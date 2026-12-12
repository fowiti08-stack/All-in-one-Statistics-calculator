CC ?= cc
CFLAGS ?= -std=c99 -O2 -Wall -Wextra -pedantic
LDFLAGS ?=
LDLIBS ?= -lm

.PHONY: all clean test

all: statcalc

statcalc: main.c stats.c statcalc.h
	$(CC) $(CFLAGS) $(LDFLAGS) -o $@ main.c stats.c $(LDLIBS)

test: statcalc tests/test_stats.c
	$(CC) $(CFLAGS) -I. -o test_stats tests/test_stats.c stats.c $(LDLIBS)
	./test_stats

clean:
	rm -f statcalc test_stats
