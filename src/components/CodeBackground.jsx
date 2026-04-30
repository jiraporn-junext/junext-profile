import { useState, useRef } from 'react'

const snippets = [
  {
    label: 'main.tf',
    dots: ['bg-red-400', 'bg-yellow-400', 'bg-green-400'],
    code: `resource "aws_ecs_service" "api" {
  name          = "junext-api"
  cluster       = aws_ecs_cluster.main.id
  desired_count = 2

  load_balancer {
    target_group_arn =
      aws_lb_target_group.api.arn
    container_name = "api"
    container_port = 8080
  }
}`,
    style: { top: '4%', left: '-45px', rotate: 'rotate(-5deg)' },
  },
  {
    label: 'grafana · api overview',
    dots: ['bg-orange-400', 'bg-yellow-400', 'bg-green-400'],
    image: '/grafana-dashboard.svg',
    style: { top: '22%', right: '-45px', rotate: 'rotate(4deg)' },
  },
  {
    label: 'bi · revenue.sql',
    dots: ['bg-blue-400', 'bg-indigo-400', 'bg-violet-400'],
    code: `SELECT
  DATE_TRUNC('month', tx_date) AS month,
  SUM(amount)                  AS revenue,
  COUNT(DISTINCT customer_id)  AS customers,
  ROUND(AVG(amount), 2)        AS avg_order
FROM transactions
WHERE status = 'completed'
GROUP BY 1
ORDER BY 1 DESC
LIMIT 12;`,
    style: { top: '42%', left: '-45px', rotate: 'rotate(3deg)' },
  },
  {
    label: 'claude code',
    dots: ['bg-teal-400', 'bg-cyan-400', 'bg-blue-400'],
    code: `$ claude "review terraform plan"

✓ Scanning resources...
✓ Checking IAM policies
⚠ Security group 0.0.0.0/0 on :22
  → Restrict to VPN CIDR block
✓ ECS task definitions OK
✓ RDS encryption enabled

2 warnings · 0 errors`,
    style: { top: '62%', right: '-45px', rotate: 'rotate(-3deg)' },
  },
  {
    label: 'forensics · analysis.py',
    dots: ['bg-red-500', 'bg-rose-400', 'bg-pink-400'],
    code: `$ volatility -f memory.dmp pslist

[*] Hashing evidence image...
sha256: a3f2c8... ✓ verified

[*] Scanning deleted artifacts
    → 1,204 recovered files
[*] Timeline anomaly detected
    2024-03-02 02:17 UTC
    → /etc/passwd accessed
    → outbound 10.0.0.5:4444
⚠ Possible C2 beaconing`,
    style: { top: '80%', left: '-45px', rotate: 'rotate(4deg)' },
  },
]

function DraggablePanel({ s }) {
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [dragging, setDragging] = useState(false)
  const startRef = useRef(null)

  const onMouseDown = (e) => {
    e.preventDefault()
    setDragging(true)
    startRef.current = {
      mouseX: e.clientX,
      mouseY: e.clientY,
      offsetX: offset.x,
      offsetY: offset.y,
    }

    const onMove = (e) => {
      setOffset({
        x: startRef.current.offsetX + e.clientX - startRef.current.mouseX,
        y: startRef.current.offsetY + e.clientY - startRef.current.mouseY,
      })
    }
    const onUp = () => {
      setDragging(false)
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseup', onUp)
    }
    document.addEventListener('mousemove', onMove)
    document.addEventListener('mouseup', onUp)
  }

  const { rotate, ...posStyle } = s.style

  return (
    <div
      className="code-bg-panel"
      style={{
        position: 'absolute',
        width: 280,
        opacity: dragging ? 0.3 : 0.13,
        transform: `translate(${offset.x}px, ${offset.y}px) ${rotate}`,
        cursor: dragging ? 'grabbing' : 'grab',
        userSelect: 'none',
        zIndex: dragging ? 20 : 0,
        transition: dragging ? 'none' : 'opacity 0.2s',
        ...posStyle,
      }}
      onMouseDown={onMouseDown}
    >
      <div className="bg-gray-900 rounded-xl shadow-2xl overflow-hidden">
        <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-gray-700/80">
          {s.dots.map((dot, i) => (
            <div key={i} className={`w-2.5 h-2.5 rounded-full ${dot}`} />
          ))}
          <span className="ml-2 text-xs text-gray-400 font-mono">{s.label}</span>
        </div>
        {s.image
          ? <img src={s.image} alt={s.label} className="w-full block" />
          : <pre className="px-4 py-3 text-xs font-mono text-green-300 leading-relaxed whitespace-pre overflow-hidden">{s.code}</pre>
        }
      </div>
    </div>
  )
}

export default function CodeBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden" style={{ zIndex: 0 }}>
      {snippets.map((s) => (
        <DraggablePanel key={s.label} s={s} />
      ))}
    </div>
  )
}
