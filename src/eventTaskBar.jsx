
import './eventTaskBar.css'

export function EventTaskBar({ filter = 'all', setFilter, counts = { all: 0, completed: 0, pending: 0 } }){
    return(
      <div className="taskbar">
          <div className={`all-task ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>
            <span>⚡</span>
             <span>All</span>
             <span className="count">{counts.all}</span>
          </div>
          <div className={`all-task ${filter === 'completed' ? 'active' : ''}`} onClick={() => setFilter('completed')}>
             <span>✅</span>
             <span>Completed</span>
             <span className="count">{counts.completed}</span>
          </div>
          <div className={`all-task ${filter === 'pending' ? 'active' : ''}`} onClick={() => setFilter('pending')}>
             <span>🚩</span>
             <span>Pending</span>
             <span className="count">{counts.pending}</span>
          </div>
      </div>
    );
}