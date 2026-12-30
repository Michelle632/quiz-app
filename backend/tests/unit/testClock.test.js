const { SUBMIT_GRACE_MS, isPastSubmitWindow } = require('../../utils/testClock');

describe('isPastSubmitWindow', () => {
  const end = new Date('2026-12-14T00:00:00Z');

  it('keeps an active test open until the grace window after endTime has passed', () => {
    expect(isPastSubmitWindow({ status: 'active', endTime: end }, end.getTime() - 1000)).toBe(false);
    expect(isPastSubmitWindow({ status: 'active', endTime: end }, end.getTime() + SUBMIT_GRACE_MS - 1)).toBe(false);
    expect(isPastSubmitWindow({ status: 'active', endTime: end }, end.getTime() + SUBMIT_GRACE_MS)).toBe(true);
  });

  it('only applies to active tests with an end time', () => {
    const later = end.getTime() + SUBMIT_GRACE_MS * 10;
    expect(isPastSubmitWindow({ status: 'waiting', endTime: end }, later)).toBe(false);
    expect(isPastSubmitWindow({ status: 'completed', endTime: end }, later)).toBe(false);
    expect(isPastSubmitWindow({ status: 'active' }, later)).toBe(false);
  });
});
