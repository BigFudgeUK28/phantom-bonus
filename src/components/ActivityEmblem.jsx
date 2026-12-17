import { Activity } from '../rating/ratingModel.js'

function ActivityEmblem({ activity }) {
    return (
        <svg
            className="activity-emblem"
            viewBox="0 0 160 160"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            <circle
                cx="80"
                cy="80"
                r="68"
                opacity="0.35"
            />

            <circle
                cx="80"
                cy="80"
                r="60"
                strokeDasharray="2 6"
                opacity="0.5"
            />

            <path d="M80 4 L85 12 L80 20 L75 12 Z" />
            <path d="M80 140 L85 148 L80 156 L75 148 Z" />
            <path d="M4 80 L12 75 L20 80 L12 85 Z" />
            <path d="M140 80 L148 75 L156 80 L148 85 Z" />

            {activity === Activity.EXPEDITION ? (
                <g>
                    <circle
                        cx="96"
                        cy="58"
                        r="12"
                    />

                    <path d="M96 38 V31" />
                    <path d="M116 58 H123" />
                    <path d="M110 44 L115 39" />

                    <path d="M30 108 L66 48 L104 108 Z" />

                    <path d="M83 76 L96 65 L130 108 H104" />

                    <path d="M50 75 L61 70 L67 77 L74 67 L82 73" />

                    <path d="M37 116 H123" />
                    <path d="M55 123 H105" />
                </g>
            ) : (
                <g>
                    <g transform="rotate(45 80 80)">
                        <path d="M80 26 L87 43 V96 H73 V43 Z" />

                        <path d="M80 42 V90" />

                        <path d="M62 96 H98" />

                        <path d="M76 96 V120 H84 V96" />

                        <circle cx="80" cy="126" r="6" />
                    </g>

                    <g transform="rotate(-45 80 80)">
                        <path
                            d="M80 26 L87 43 V96 H73 V43 Z"
                            fill="var(--preview-background)"
                        />

                        <path d="M80 42 V90" />

                        <path d="M62 96 H98" />

                        <path d="M76 96 V120 H84 V96" />

                        <circle cx="80" cy="126" r="6" />
                    </g>
                </g>
            )}
        </svg>
    )
}

export default ActivityEmblem