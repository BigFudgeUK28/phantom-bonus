function ConfirmationControls({
    hasConfirmedResult,
    isCurrentSelectionConfirmed,
    onConfirm
}) {
    let buttonText = 'Confirm selection'
    let statusMessage = 'No selection confirmed yet.'
    let statusClass = 'unconfirmed'

    if (isCurrentSelectionConfirmed) {
        buttonText = 'Selection confirmed'

        statusMessage =
            'Your current selection is confirmed.'

        statusClass = 'confirmed'
    } else if (hasConfirmedResult) {
        buttonText = 'Update confirmation'

        statusMessage =
            'You have unconfirmed changes. Your previous selection is preserved.'

        statusClass = 'pending'
    }

    return (
        <div className="confirmation-controls">
            <p
                className={`confirmation-status status-${statusClass}`}
                role="status"
                aria-atomic="true"
            >
                {statusMessage}
            </p>

            <button
                type="button"
                className="confirmation-button"
                onClick={onConfirm}
                disabled={isCurrentSelectionConfirmed}
            >
                {buttonText}
            </button>
        </div>
    )
}

export default ConfirmationControls