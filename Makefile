.PHONY: legacy legacy-test clean

legacy:
	$(MAKE) -C legacy/statcalc

legacy-test:
	$(MAKE) -C legacy/statcalc test

clean:
	$(MAKE) -C legacy/statcalc clean
