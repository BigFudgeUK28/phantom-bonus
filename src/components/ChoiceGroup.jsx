function ChoiceGroup({
    name,
    label,
    options,
    selectedValue,
    onChange
}) {
    return (
        <fieldset className="choice-group">
            <legend>{label}</legend>

            <div className="choice-options">
                {Object.entries(options).map(([value, displayName]) => (
                    <label
                        key={value}
                        className="choice-option"
                    >
                        <input
                            type="radio"
                            name={name}
                            value={value}
                            checked={selectedValue === value}
                            onChange={() => onChange(value)}
                        />

                        <span className="choice-label">
                            {displayName}
                        </span>
                    </label>
                ))}
            </div>
        </fieldset>
    )
}

export default ChoiceGroup