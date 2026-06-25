import './progressBar.css'

export function ProgressBar({ total = 0, completed = 0 }){
    const percent = total ? Math.round((completed / total) * 100) : 0

    return(
        <div className="progress-bar-container" aria-live="polite">
            <div className="progress-bar-top">
                <div className="progress-bar-text">{completed} / {total} completed</div>
                <div className="progress-bar-percent">{percent}%</div>
            </div>
            <div className="progress-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow={percent}>
                <div className="progress-bar-fill" style={{ width: `${percent}%` }} />
            </div>
        </div>
    )
}