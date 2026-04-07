export const refreshFrequency = 30000

// 在这里填入你的 DeepSeek API Key
// 或者通过环境变量传入（推荐）
const DEEPSEEK_API_KEY = "your_deepseek_api_key_here"

export const command = `
  balance=$(curl -s "https://api.deepseek.com/user/balance" -H "Authorization: Bearer ${DEEPSEEK_API_KEY}" | python3 -c 'import sys,json; b=json.load(sys.stdin).get("balance_infos",[]); print("¥"+str(round(float(b[0]["total_balance"]),2)) if b else "ERR")')
  openclaw=$(pgrep -x node > /dev/null && echo "运行中" || echo "已停止")
  echo "$balance|$openclaw"
`

export const className = `
  left: 20px;
  top: 20px;
  font-family: -apple-system;
  color: white;
  min-width: 220px;
`

export const render = ({ output }) => {
  const parts = (output || '').trim().split('|')
  const balance = parts[0] || '加载中...'
  const openclaw = parts[1] || '检测中...'
  const clawOk = openclaw === '运行中'

  const cardStyle = {
    background: 'linear-gradient(135deg, rgba(20,20,30,0.88), rgba(10,10,20,0.92))',
    borderRadius: '14px',
    border: '1px solid rgba(255,255,255,0.08)',
    backdropFilter: 'blur(20px)',
    marginBottom: '8px',
    overflow: 'hidden',
  }

  const headerStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '10px 14px',
    borderBottom: '1px solid rgba(255,255,255,0.06)',
  }

  const subCardStyle = {
    margin: '8px',
    background: 'rgba(255,255,255,0.04)',
    borderRadius: '10px',
    padding: '10px 12px',
    border: '1px solid rgba(255,255,255,0.06)',
  }

  const dotStyle = {
    width: '7px',
    height: '7px',
    borderRadius: '50%',
    background: clawOk ? '#34d399' : '#f87171',
    boxShadow: clawOk ? '0 0 6px #34d399' : '0 0 6px #f87171',
    flexShrink: 0,
  }

  return (
    <div>
      <div style={cardStyle}>
        <div style={headerStyle}>
          <div style={dotStyle}/>
          <span style={{fontSize:'12px', fontWeight:'600', letterSpacing:'0.3px'}}>OpenClaw</span>
          <span style={{fontSize:'11px', marginLeft:'auto', color: clawOk ? '#34d399' : '#f87171'}}>{openclaw}</span>
        </div>
        <div style={subCardStyle}>
          <div style={{display:'flex', alignItems:'center', gap:'6px', marginBottom:'6px'}}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="12" fill="#4D6BFE"/>
              <path d="M7 9.5C7 8.12 8.12 7 9.5 7h5C15.88 7 17 8.12 17 9.5v5c0 1.38-1.12 2.5-2.5 2.5h-5C8.12 17 7 15.88 7 14.5v-5z" fill="white" opacity="0.9"/>
              <circle cx="10" cy="11" r="1.2" fill="#4D6BFE"/>
              <circle cx="14" cy="11" r="1.2" fill="#4D6BFE"/>
            </svg>
            <span style={{fontSize:'11px', opacity:0.5}}>DeepSeek 余额</span>
          </div>
          <div style={{fontSize:'20px', fontWeight:'700', paddingLeft:'22px'}}>{balance}</div>
        </div>
      </div>
    </div>
  )
}
