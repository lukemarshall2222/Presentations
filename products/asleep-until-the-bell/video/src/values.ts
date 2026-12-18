// Every figure on screen comes from check/check.py, which recomputes the arithmetic and models the main loop and
// writes check/values.json (copied here as src/values.json; tools/values-check.mjs keeps the two equal and checks
// what the scenes and the narration say).
import VJ from './values.json';
export const V = VJ as any;
/** A whole number with commas, as written on screen. */
export const n = (x: number) => x.toLocaleString('en-US');
/** The source's main loop, exactly as the outline prints it (S7.1). */
export const LOOP = `volatile uint16_t gInterruptCause = 0; // bitmasked flags: which interrupt has occurred

void main() {
    uint16_t cause;
    Initialize();
    while (1) {
        InterruptsOff();                 // atomic, interrupt-safe read
        cause = gInterruptCause;
        InterruptsOn();
        while (cause) {
            // each handler clears its bit in gInterruptCause
            if (cause & 0x01) { HandleSlowTimer(); }
            if (cause & 0x02) { HandleADCConversion(); }
            FeedWatchdog();              // while awake, keep the watchdog happy
            InterruptsOff();
            cause = gInterruptCause;
            InterruptsOn();
        }
        InterruptsOff();                 // read again, with no new interrupts
        if (gInterruptCause == 0) {
            InterruptsOn();
            GoToSleep();                 // an interrupt wakes it and the loop runs
        }
        InterruptsOn();
    }
}`;
/** The fix, as a labelled sketch (S7.3): enabling interrupts and sleeping in one step. */
export const FIX = 'EnableInterruptsAndSleep();';
