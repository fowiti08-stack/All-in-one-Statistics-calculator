StatCalc

An open source statistics calculator written in C. Give it your data, get the statistics, and get a plain-language reading of what they mean. No hand calculation required.

Status: in development. First public release (v1.0) targeted for May to June.

What is this all about?

StatCalc is built to help students, researchers and statisticians carry out statistical analysis without doing every calculation by hand. You enter or load a dataset, choose what you want, and StatCalc returns accurate results together with the formula used and a short interpretation.

It is written in plain C (C99) with no external dependencies besides the standard library, so it is fast, small, and runs on Linux, Windows, macOS and even Termux on Android.

Why another calculator?
Transparent: every result can show its formula and working, so it teaches as well as computes.
Handles grouped data: many calculators only accept raw values. StatCalc also works from frequency tables and class intervals, as used in textbooks and exams.
Explains results: it suggests possible conclusions (for example, "the distribution is moderately right-skewed").
Open and free: anyone can read, verify, improve and reuse the code.
Features
1. Descriptive statistics
Group	Quantities
Central tendency	Mean, median, mode (including multimodal), geometric mean, harmonic mean, weighted mean, trimmed mean
Position	Quartiles (Q1, Q2, Q3), deciles, percentiles, minimum, maximum
Spread	Range, IQR, variance (population and sample), standard deviation, coefficient of variation, mean absolute deviation, standard error
Shape	Skewness (population and sample-adjusted), kurtosis and excess kurtosis, Pearson's skewness coefficients, Bowley's skewness
Outliers	Detection using the 1.5 x IQR rule and z-scores
2. Ungrouped and grouped data
Ungrouped: a list of raw values typed in, piped in, or read from a file.
Grouped: class intervals with frequencies. Uses class midpoints and interpolation formulas for median, mode, quartiles and percentiles.
Builds frequency tables, relative and cumulative frequencies for raw data on request.
3. Relationships between variables (two-variable data)
Covariance
Pearson and Spearman correlation
Simple linear regression (slope, intercept, R squared)
4. Inference tools (later versions)
Confidence intervals for the mean
One-sample and two-sample t-tests
Chi-square goodness of fit
Normality indicators based on skewness and kurtosis
5. Interpretation engine ("suggested conclusions")

After calculating, StatCalc can print a short, rule-based reading. For example:

Skewness = 0.84   -> Moderately right-skewed: a few large values pull the mean above the median.
Mean 52.1 > Median 48.0 -> Consistent with right skew.
Kurtosis (excess) = -0.4 -> Slightly flatter than a normal distribution.
Outliers: 2 values above the upper fence (91, 97).

Important: these are suggestions based on standard rules of thumb, not a replacement for professional judgement. StatCalc always prints the numbers and the rule it used so you can check it.

Input and output

Input options

Interactive menu
Command line arguments and pipes: echo "2 4 4 4 5 5 7 9" | statcalc --all
CSV or text file: statcalc --file data.csv --column 2
Grouped data file with class limits and frequencies

Output options

Readable table in the terminal (default)
--csv and --json for use in other programs
--steps to show formulas and working
--save report.txt to export a report
Planned project structure
statcalc/
├── src/
│   ├── main.c          # entry point, menu and command line
│   ├── stats.c / .h    # descriptive statistics (ungrouped)
│   ├── grouped.c / .h  # grouped-data formulas
│   ├── bivariate.c / .h# correlation and regression
│   ├── interpret.c / .h# rule-based conclusions
│   ├── io.c / .h       # reading files, printing tables, CSV/JSON
│   └── utils.c / .h    # sorting, memory helpers, validation
├── tests/              # known-answer tests
├── docs/               # formulas and worked examples
├── examples/           # sample datasets
├── Makefile
├── README.md
├── CONTRIBUTING.md
├── CODE_OF_CONDUCT.md
├── LICENSE             # MIT
└── .gitignore
Building and running

```bash
git clone https://github.com/<your-username>/statcalc.git
cd statcalc
make
./statcalc 2 4 4 4 5 5 7 9
echo "2 4 4 4 5 5 7 9" | ./statcalc
./statcalc --file data.csv --column 2 --json
```

Requires: gcc (or any C99 compiler), make, and the standard C library.

Quality and accuracy

A statistics tool is only useful if it is right. StatCalc will:

be tested against textbook answers and results from R or Python on the same data
handle edge cases clearly (empty data, one value, all values equal, division by zero) with error messages rather than crashes
state which formula variant it uses (population vs sample) in every output
Roadmap
Version	Target	Contents
v0.1	Jan	Mean, median, mode, range, variance, standard deviation
v0.2	Feb	Quartiles, IQR, percentiles, outlier detection
v0.3	Mar	Skewness, kurtosis, shape measures
v0.4	Apr	Grouped data support and frequency tables
v0.5	Apr to May	Interpretation engine, file input, CSV and JSON output
v1.0	May to June	Tests, documentation, examples, first public release
v1.x	After release	Correlation, regression, confidence intervals, t-tests
v2.0	Later	Optional graphical interface or web version, histograms and box plots
Contributing

Contributions are welcome, whether code, tests, documentation, or bug reports.

Look for issues labelled good first issue
Read CONTRIBUTING.md before opening a pull request
Add a test for any new statistic, with the source of the expected answer
License

MIT License. Free to use, modify and share.

Author

Created by Felix James, data science student, Kenya.
