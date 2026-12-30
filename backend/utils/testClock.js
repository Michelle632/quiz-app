// The page submits when its countdown reaches zero, so that request reaches the server a moment after
// endTime. Answers are taken for this long after endTime, and a test only counts as over once the window
// has passed: the public page reveals correct answers then, so it must not do so while late submits count.
const SUBMIT_GRACE_MS = 30 * 1000;

function isPastSubmitWindow(test, now = Date.now()) {
    return test.status === 'active' && Boolean(test.endTime)
        && new Date(test.endTime).getTime() + SUBMIT_GRACE_MS <= new Date(now).getTime();
}

module.exports = { SUBMIT_GRACE_MS, isPastSubmitWindow };
