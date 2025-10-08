import { useImperativeHandle, useRef } from "react";

export default function ResultModal({ ref, remainTime, targetTime, onReset }) {
    const dialog = useRef();

    const userLost = remainTime <= 0;
    const formattedRemainingTime = (remainTime / 1000).toFixed(2);
    const score = Math.round((1 - remainTime / (targetTime * 1000)) * 100);

    useImperativeHandle(ref, () => {
        return {
            open() {
                dialog.current.showModal();
            }
        };
    });

    return (
        <dialog className="result-modal" ref={dialog} onClose={onReset}>
            {userLost && <h2>You lose!</h2>}
            {!userLost && <h2>Your score: {score}</h2>}
            <p>The target time was <strong>{targetTime} seconds.</strong></p>
            <p>You stopped the time with <strong>{formattedRemainingTime} seconds left.</strong></p>
            <form method="dialog" onSubmit={onReset}>
                <button>Close</button>
            </form>
        </dialog>
    );
}