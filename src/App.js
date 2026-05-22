import { useState, useRef, useEffect } from 'react';
import { MOCK_USERS, INITIAL_STORES, INITIAL_ORDERS, INITIAL_PROVIDER_MENU, TAG_COLORS } from './data';

const BRAND = '#C8102E';
const BRAND_LIGHT = '#FFF3F4';

// ─── 共通コンポーネント ────────────────────────────────

function Tag({ label, type = 'red' }) {
  const c = TAG_COLORS[type] || TAG_COLORS.red;
  return (
    <span style={{ background: c.bg, color: c.text, border: `0.5px solid ${c.border}`, borderRadius: 20, fontSize: 11, padding: '2px 9px', whiteSpace: 'nowrap', display: 'inline-block' }}>
      {label}
    </span>
  );
}

function StatusBadge({ status }) {
  const map = {
    new:      { bg: '#FFF3F4', color: '#A32D2D', label: '新規' },
    progress: { bg: '#FAEEDA', color: '#633806', label: '進行中' },
    done:     { bg: '#E1F5EE', color: '#085041', label: '完了' },
  };
  const s = map[status] || map.new;
  return <span style={{ background: s.bg, color: s.color, borderRadius: 20, fontSize: 11, padding: '3px 10px' }}>{s.label}</span>;
}

function Btn({ children, primary, green, onClick, style = {} }) {
  const bg = primary ? BRAND : green ? '#085041' : 'transparent';
  const color = (primary || green) ? '#fff' : '#666';
  const border = (primary || green) ? 'none' : '0.5px solid #ccc';
  return (
    <button onClick={onClick} style={{ padding: '8px 20px', borderRadius: 8, fontSize: 13, cursor: 'pointer', fontFamily: 'inherit', background: bg, color, border, ...style }}>
      {children}
    </button>
  );
}

function FieldRow({ label, children }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <label style={{ display: 'block', fontSize: 13, color: '#666', marginBottom: 5 }}>{label}</label>
      {children}
    </div>
  );
}

function TextInput({ value, onChange, type = 'text', placeholder }) {
  return (
    <input type={type} value={value} onChange={onChange} placeholder={placeholder}
      style={{ width: '100%', padding: '9px 12px', border: '0.5px solid #ddd', borderRadius: 8, fontSize: 13, fontFamily: 'inherit', outline: 'none', background: '#fff', boxSizing: 'border-box' }} />
  );
}

function SelectInput({ value, onChange, options }) {
  return (
    <select value={value} onChange={onChange}
      style={{ width: '100%', padding: '9px 12px', border: '0.5px solid #ddd', borderRadius: 8, fontSize: 13, fontFamily: 'inherit', outline: 'none', background: '#fff' }}>
      <option value=''>選択してください</option>
      {options.map(o => <option key={o} value={o}>{o}</option>)}
    </select>
  );
}

// ─── チャットボックス ──────────────────────────────────

function ChatBox() {
  const [msgs, setMsgs] = useState([{ from: 'recv', text: 'はじめまして！ご質問があればお気軽にどうぞ。' }]);
  const [input, setInput] = useState('');
  const ref = useRef(null);
  useEffect(() => { ref.current?.scrollIntoView({ behavior: 'smooth' }); }, [msgs]);

  const send = () => {
    if (!input.trim()) return;
    setMsgs(m => [...m, { from: 'sent', text: input.trim() }]);
    setInput('');
    setTimeout(() => setMsgs(m => [...m, { from: 'recv', text: 'ありがとうございます！ご要望に対応可能です。日程を確認して折り返しご連絡します。' }]), 800);
  };

  return (
    <div style={{ border: '0.5px solid #e5e5e5', borderRadius: 12, marginTop: 16 }}>
      <div style={{ padding: '10px 14px', borderBottom: '0.5px solid #e5e5e5', fontSize: 13, fontWeight: 500, display: 'flex', alignItems: 'center', gap: 7 }}>
        <span style={{ width: 8, height: 8, background: '#1D9E75', borderRadius: '50%', display: 'inline-block' }}></span>
        チャット（自動翻訳対応）
      </div>
      <div style={{ height: 140, overflowY: 'auto', padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: 8 }}>
        {msgs.map((m, i) => (
          <div key={i} style={{ alignSelf: m.from === 'sent' ? 'flex-end' : 'flex-start', background: m.from === 'sent' ? BRAND : '#f5f4f0', color: m.from === 'sent' ? '#fff' : '#333', borderRadius: 8, padding: '8px 12px', fontSize: 13, maxWidth: '80%', lineHeight: 1.5 }}>
            {m.text}
          </div>
        ))}
        <div ref={ref} />
      </div>
      <div style={{ display: 'flex', gap: 8, padding: '8px 12px', borderTop: '0.5px solid #e5e5e5' }}>
        <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && send()} placeholder='メッセージを入力...'
          style={{ flex: 1, padding: '7px 10px', border: '0.5px solid #ddd', borderRadius: 7, fontSize: 13, fontFamily: 'inherit', outline: 'none' }} />
        <Btn primary onClick={send} style={{ padding: '7px 14px' }}>送信</Btn>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════
// ログイン画面
// ══════════════════════════════════════════════════════

function LoginPage({ onLogin, onGoRegister }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = () => {
    const u = MOCK_USERS.find(x => x.email === email && x.password === password);
    if (u) { onLogin(u); }
    else { setError('メールアドレスまたはパスワードが正しくありません'); }
  };

  const quickLogin = role => onLogin(MOCK_USERS.find(u => u.role === role));

  const card = { background: '#fff', border: '0.5px solid #e5e5e5', borderRadius: 16, padding: 28 };

  return (
    <div style={{ minHeight: '100vh', background: '#f5f4f0', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div style={{ width: '100%', maxWidth: 400 }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div style={{ width: 44, height: 44, background: BRAND, borderRadius: 12, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 18, fontWeight: 500, marginBottom: 10 }}>CL</div>
          <div style={{ fontSize: 20, fontWeight: 500 }}>CaterLink</div>
          <div style={{ fontSize: 13, color: '#aaa', marginTop: 3 }}>Canada · ケータリングマッチング</div>
        </div>

        <div style={{ ...card, marginBottom: 12 }}>
          <div style={{ fontSize: 15, fontWeight: 500, marginBottom: 18 }}>ログイン</div>
          <FieldRow label='メールアドレス'><TextInput type='email' value={email} onChange={e => setEmail(e.target.value)} placeholder='your@email.com' /></FieldRow>
          <FieldRow label='パスワード'><TextInput type='password' value={password} onChange={e => setPassword(e.target.value)} placeholder='パスワードを入力' /></FieldRow>
          {error && <div style={{ color: BRAND, fontSize: 13, marginBottom: 12, padding: '8px 12px', background: BRAND_LIGHT, borderRadius: 7 }}>{error}</div>}
          <Btn primary onClick={handleLogin} style={{ width: '100%', marginTop: 4 }}>ログイン</Btn>
          <div style={{ textAlign: 'center', marginTop: 14, fontSize: 13, color: '#aaa' }}>
            アカウントをお持ちでない方は{' '}
            <span onClick={onGoRegister} style={{ color: BRAND, cursor: 'pointer' }}>事業者として登録 →</span>
          </div>
        </div>

        <div style={card}>
          <div style={{ fontSize: 12, color: '#aaa', marginBottom: 12, textAlign: 'center' }}>── デモ用クイックログイン ──</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {[
              { role: 'company',  label: '🏢 企業ユーザーとしてログイン',  sub: 'ケータリングを検索・予約する', bg: BRAND_LIGHT, bc: '#F7C1C1', tc: '#A32D2D' },
              { role: 'provider', label: '👨‍🍳 事業者としてログイン',       sub: '注文・メニューを管理する',     bg: '#F0FBF6',   bc: '#9FE1CB', tc: '#085041' },
              { role: 'admin',    label: '🛡️ 管理者としてログイン',         sub: '審査・手数料を管理する',       bg: '#fafafa',   bc: '#e5e5e5', tc: '#444' },
            ].map(({ role, label, sub, bg, bc, tc }) => (
              <button key={role} onClick={() => quickLogin(role)} style={{ padding: '10px 14px', border: `0.5px solid ${bc}`, borderRadius: 9, background: bg, cursor: 'pointer', textAlign: 'left', fontFamily: 'inherit' }}>
                <div style={{ fontSize: 13, fontWeight: 500, color: tc }}>{label}</div>
                <div style={{ fontSize: 11, color: '#aaa', marginTop: 2 }}>{sub}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════
// 事業者登録フォーム（3ステップ）
// ══════════════════════════════════════════════════════

function RegisterPage({ onComplete, onBack }) {
  const [step, setStep] = useState(1);
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({
    name: '', email: '', phone: '', password: '',
    storeName: '', cuisine: '', city: '', priceFrom: '', minGuests: '', desc: '',
    emoji: '🍽️', halal: false, vegan: false, gluten: false, kosher: false, sameday: false,
    agree: false,
  });
  const upd = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const validate1 = () => form.name && form.email.includes('@') && form.password.length >= 8;
  const validate2 = () => form.storeName && form.cuisine && form.city && form.priceFrom && form.desc;

  const handleNext = () => {
    if (step === 1 && validate1()) setStep(2);
    else if (step === 2 && validate2()) setStep(3);
  };

  const handleSubmit = () => {
    if (!form.agree) return;
    const newStore = {
      id: Date.now(), name: form.storeName, emoji: form.emoji,
      city: form.city, cuisine: form.cuisine,
      rating: 0, reviews: 0,
      priceFrom: parseInt(form.priceFrom) || 20,
      minGuests: parseInt(form.minGuests) || 20,
      tags: ['halal','vegan','gluten','kosher','sameday'].filter(k => form[k]).map(k => ({ halal:'Halal', vegan:'Vegan', gluten:'Gluten-Free', kosher:'Kosher', sameday:'Same-Day' }[k])),
      tagType: ['halal','vegan','gluten','kosher','sameday'].filter(k => form[k]).map(k => ({ halal:'red', vegan:'green', gluten:'green', kosher:'amber', sameday:'amber' }[k])),
      desc: form.desc, menu: [], verified: false,
    };
    onComplete(newStore);
    setDone(true);
  };

  const emojis = ['🍽️','🍱','🥗','🍕','🥩','🍣','🌮','🥐','🌿','🍁','🐟','🌾','🏛️','🥘','🍜'];
  const card = { background: '#fff', border: '0.5px solid #e5e5e5', borderRadius: 16, padding: 26 };

  if (done) return (
    <div style={{ minHeight: '100vh', background: '#f5f4f0', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div style={{ ...card, maxWidth: 440, width: '100%', textAlign: 'center' }}>
        <div style={{ fontSize: 48, marginBottom: 14 }}>🎉</div>
        <div style={{ fontSize: 18, fontWeight: 500, marginBottom: 8 }}>登録申請を受け付けました！</div>
        <div style={{ fontSize: 13, color: '#666', lineHeight: 1.8, marginBottom: 20 }}>
          管理者が審査を行い、<strong>1〜2営業日</strong>以内にメールでご連絡します。<br />審査通過後、プラットフォームに掲載されます。
        </div>
        <div style={{ background: BRAND_LIGHT, borderRadius: 10, padding: 14, marginBottom: 20, fontSize: 13, color: '#A32D2D', textAlign: 'left' }}>
          📋 店舗名：{form.storeName}<br />📍 エリア：{form.city}<br />🍽️ ジャンル：{form.cuisine}
        </div>
        <Btn primary onClick={onBack} style={{ width: '100%' }}>ログインページへ戻る</Btn>
      </div>
    </div>
  );

  return (
    <div style={{ minHeight: '100vh', background: '#f5f4f0', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div style={{ width: '100%', maxWidth: 520 }}>
        <div style={{ textAlign: 'center', marginBottom: 18 }}>
          <div style={{ width: 34, height: 34, background: BRAND, borderRadius: 9, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 14, fontWeight: 500, marginBottom: 8 }}>CL</div>
          <div style={{ fontSize: 15, fontWeight: 500 }}>CaterLink — 事業者登録</div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 18 }}>
          {[1, 2, 3].map((s, i) => (
            <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <div style={{ width: 26, height: 26, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 500, background: step >= s ? BRAND : '#e5e5e5', color: step >= s ? '#fff' : '#aaa' }}>{s}</div>
              <span style={{ fontSize: 12, color: step >= s ? BRAND : '#aaa' }}>{['アカウント', '店舗情報', '確認'][i]}</span>
              {i < 2 && <div style={{ width: 20, height: 1, background: '#e5e5e5' }}></div>}
            </div>
          ))}
        </div>

        <div style={card}>
          {step === 1 && (
            <>
              <FieldRow label='担当者氏名 *'><TextInput value={form.name} onChange={e => upd('name', e.target.value)} placeholder='山田 太郎' /></FieldRow>
              <FieldRow label='メールアドレス *'><TextInput type='email' value={form.email} onChange={e => upd('email', e.target.value)} placeholder='your@email.com' /></FieldRow>
              <FieldRow label='電話番号'><TextInput type='tel' value={form.phone} onChange={e => upd('phone', e.target.value)} placeholder='+1 (416) 000-0000' /></FieldRow>
              <FieldRow label='パスワード（8文字以上） *'><TextInput type='password' value={form.password} onChange={e => upd('password', e.target.value)} placeholder='••••••••' /></FieldRow>
            </>
          )}

          {step === 2 && (
            <>
              <FieldRow label='店舗アイコン'>
                <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
                  {emojis.map(e => (
                    <button key={e} onClick={() => upd('emoji', e)} style={{ width: 36, height: 36, borderRadius: 7, fontSize: 18, cursor: 'pointer', border: `2px solid ${form.emoji === e ? BRAND : '#e5e5e5'}`, background: form.emoji === e ? BRAND_LIGHT : 'transparent' }}>{e}</button>
                  ))}
                </div>
              </FieldRow>
              <FieldRow label='店舗名 *'><TextInput value={form.storeName} onChange={e => upd('storeName', e.target.value)} placeholder='例：Maple Leaf Catering' /></FieldRow>
              <FieldRow label='料理ジャンル *'>
                <SelectInput value={form.cuisine} onChange={e => upd('cuisine', e.target.value)} options={['Canadian','Asian','French','Mexican','Vegan','Italian','Japanese','Indian','Mediterranean']} />
              </FieldRow>
              <FieldRow label='対応エリア *'>
                <SelectInput value={form.city} onChange={e => upd('city', e.target.value)} options={['Toronto, ON','Vancouver, BC','Montreal, QC','Calgary, AB','Ottawa, ON','Edmonton, AB','Winnipeg, MB','Halifax, NS']} />
              </FieldRow>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <FieldRow label='最低価格（C$/人） *'><TextInput type='number' value={form.priceFrom} onChange={e => upd('priceFrom', e.target.value)} placeholder='25' /></FieldRow>
                <FieldRow label='最低注文人数'><TextInput type='number' value={form.minGuests} onChange={e => upd('minGuests', e.target.value)} placeholder='20' /></FieldRow>
              </div>
              <FieldRow label='店舗紹介文 *'>
                <textarea value={form.desc} onChange={e => upd('desc', e.target.value)} rows={3} placeholder='サービスの特徴・対応可能な規模などを記入'
                  style={{ width: '100%', padding: '9px 12px', border: '0.5px solid #ddd', borderRadius: 8, fontSize: 13, fontFamily: 'inherit', outline: 'none', resize: 'vertical', boxSizing: 'border-box' }} />
              </FieldRow>
              <FieldRow label='対応オプション'>
                <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap' }}>
                  {[['halal','Halal'],['vegan','Vegan'],['gluten','Gluten-Free'],['kosher','Kosher'],['sameday','即日対応']].map(([k, l]) => (
                    <button key={k} onClick={() => upd(k, !form[k])} style={{ padding: '5px 12px', borderRadius: 20, fontSize: 12, cursor: 'pointer', fontFamily: 'inherit', background: form[k] ? BRAND_LIGHT : 'transparent', color: form[k] ? BRAND : '#888', border: `0.5px solid ${form[k] ? BRAND : '#ddd'}` }}>{l}</button>
                  ))}
                </div>
              </FieldRow>
            </>
          )}

          {step === 3 && (
            <>
              <div style={{ background: '#f9f8f5', borderRadius: 12, padding: 16, marginBottom: 18 }}>
                <div style={{ fontSize: 13, fontWeight: 500, color: '#888', marginBottom: 10 }}>登録内容の確認</div>
                {[['担当者', form.name],['メール', form.email],['店舗名', `${form.emoji} ${form.storeName}`],['ジャンル', form.cuisine],['エリア', form.city],['最低価格', `C$${form.priceFrom}/人`],
                  ['対応オプション', ['halal','vegan','gluten','kosher','sameday'].filter(k=>form[k]).map(k=>({halal:'Halal',vegan:'Vegan',gluten:'Gluten-Free',kosher:'Kosher',sameday:'即日対応'}[k])).join(', ')||'なし'],
                ].map(([k, v]) => (
                  <div key={k} style={{ display: 'flex', gap: 10, padding: '6px 0', borderBottom: '0.5px solid #eee', fontSize: 13 }}>
                    <span style={{ color: '#aaa', width: 90, flexShrink: 0 }}>{k}</span>
                    <span style={{ fontWeight: 500 }}>{v}</span>
                  </div>
                ))}
              </div>
              <div style={{ background: '#F0EFFE', border: '0.5px solid #C9C0F8', borderRadius: 10, padding: 13, marginBottom: 16, fontSize: 13, color: '#4C3B9E' }}>
                📋 登録後、管理者が審査します（通常1〜2営業日）。通過後に掲載されます。
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 6 }}>
                <input type='checkbox' id='agree' checked={form.agree} onChange={e => upd('agree', e.target.checked)} style={{ marginTop: 3, cursor: 'pointer', accentColor: BRAND }} />
                <label htmlFor='agree' style={{ fontSize: 13, color: '#555', cursor: 'pointer', lineHeight: 1.6 }}>
                  <span style={{ color: BRAND }}>利用規約</span>および<span style={{ color: BRAND }}>プライバシーポリシー</span>に同意します
                </label>
              </div>
            </>
          )}

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 22, gap: 10 }}>
            <Btn onClick={step === 1 ? onBack : () => setStep(s => s - 1)}>{step === 1 ? '← ログインに戻る' : '← 戻る'}</Btn>
            {step < 3
              ? <Btn primary onClick={handleNext}>次へ →</Btn>
              : <Btn primary onClick={handleSubmit}>登録を申請する 🎉</Btn>
            }
          </div>
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════
// 企業ユーザー画面
// ══════════════════════════════════════════════════════

function CompanyApp({ user, onLogout, stores }) {
  const [city, setCity] = useState('');
  const [cuisine, setCuisine] = useState('');
  const [results, setResults] = useState(stores.filter(s => s.verified));
  const [selected, setSelected] = useState(null);
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);

  useEffect(() => { setResults(stores.filter(s => s.verified)); }, [stores]);

  const doSearch = () => {
    let r = stores.filter(s => s.verified);
    if (city) r = r.filter(s => s.city.includes(city));
    if (cuisine) r = r.filter(s => s.cuisine === cuisine);
    setResults(r);
    setSelected(null);
  };

  const navStyle = { background: '#fff', borderBottom: '0.5px solid #e5e5e5', padding: '0 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 54, position: 'sticky', top: 0, zIndex: 100 };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: '#f5f4f0' }}>
      <nav style={navStyle}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 28, height: 28, background: BRAND, borderRadius: 7, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 12, fontWeight: 500 }}>CL</div>
          <span style={{ fontSize: 15, fontWeight: 500 }}>CaterLink</span>
          <span style={{ fontSize: 11, padding: '2px 8px', background: BRAND_LIGHT, color: '#A32D2D', borderRadius: 20 }}>企業</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <span style={{ fontSize: 13, color: '#888' }}>🏢 {user.name}</span>
          <Btn onClick={onLogout} style={{ padding: '5px 14px', fontSize: 12 }}>ログアウト</Btn>
        </div>
      </nav>

      <main style={{ flex: 1, maxWidth: 860, margin: '0 auto', width: '100%', padding: '0 16px 40px' }}>
        {selected ? (
          <div style={{ marginTop: 20 }}>
            <div style={{ background: '#fff', border: '0.5px solid #e5e5e5', borderRadius: 12, padding: 24 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                <div>
                  <div style={{ fontSize: 22, fontWeight: 500, marginBottom: 6 }}>{selected.emoji} {selected.name}</div>
                  <div style={{ fontSize: 13, color: '#888', marginBottom: 8 }}>📍 {selected.city} · ★ {selected.rating} ({selected.reviews} reviews) · C${selected.priceFrom}/人〜</div>
                  <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>{selected.tags.map((t, i) => <Tag key={t} label={t} type={selected.tagType[i]} />)}</div>
                </div>
                <Btn onClick={() => { setSelected(null); setQuoteSubmitted(false); }}>← 一覧に戻る</Btn>
              </div>
              <p style={{ fontSize: 13, color: '#666', lineHeight: 1.7, marginBottom: 18 }}>{selected.desc}</p>

              <div style={{ fontWeight: 500, fontSize: 14, marginBottom: 10 }}>メニュー</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 22 }}>
                {selected.menu.map(m => (
                  <div key={m.n} style={{ background: '#f9f8f5', borderRadius: 8, padding: '10px 12px', display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: 13 }}>{m.n}</span>
                    <strong style={{ fontSize: 13, color: BRAND }}>C${m.p}</strong>
                  </div>
                ))}
              </div>

              <hr style={{ border: 'none', borderTop: '0.5px solid #e5e5e5', margin: '0 0 20px' }} />
              <div style={{ fontWeight: 500, fontSize: 14, marginBottom: 14 }}>見積依頼</div>
              {quoteSubmitted ? (
                <div style={{ background: '#E1F5EE', border: '0.5px solid #9FE1CB', borderRadius: 10, padding: 18, color: '#085041', textAlign: 'center' }}>
                  ✅ 見積依頼を送信しました！2時間以内にご連絡いたします。
                </div>
              ) : (
                <div style={{ background: '#f9f8f5', borderRadius: 12, padding: 18 }}>
                  {[['日時','date'],['場所','text'],['人数','number'],['予算','text'],['備考','text']].map(([l, t]) => (
                    <div key={l} style={{ display: 'flex', gap: 10, marginBottom: 10, alignItems: 'center' }}>
                      <span style={{ fontSize: 13, color: '#888', width: 60, flexShrink: 0 }}>{l}</span>
                      <input type={t} style={{ flex: 1, padding: '7px 10px', border: '0.5px solid #ddd', borderRadius: 7, fontSize: 13, fontFamily: 'inherit', outline: 'none', background: '#fff' }} />
                    </div>
                  ))}
                  <Btn primary onClick={() => setQuoteSubmitted(true)} style={{ width: '100%', marginTop: 4 }}>見積を依頼する</Btn>
                </div>
              )}
              <ChatBox />
            </div>
          </div>
        ) : (
          <>
            <div style={{ textAlign: 'center', padding: '44px 0 32px', borderBottom: '0.5px solid #e5e5e5' }}>
              <div style={{ display: 'inline-block', background: BRAND_LIGHT, border: '0.5px solid #F7C1C1', borderRadius: 20, padding: '4px 14px', fontSize: 12, color: '#A32D2D', marginBottom: 16 }}>
                📍 カナダ全国対応のケータリングマッチング
              </div>
              <h1 style={{ fontSize: 28, fontWeight: 500, lineHeight: 1.35, marginBottom: 10, letterSpacing: -0.5 }}>
                会議も、イベントも、<span style={{ color: BRAND }}>最高のケータリング</span>を。
              </h1>
              <p style={{ fontSize: 14, color: '#666', lineHeight: 1.8, maxWidth: 500, margin: '0 auto' }}>エリア・人数・食の制限から最適な事業者を検索し、見積から予約まで一括管理。</p>
              <div style={{ display: 'flex', justifyContent: 'center', gap: 32, marginTop: 24, flexWrap: 'wrap' }}>
                {[['1,200+','登録事業者'],['8,400+','累計受注'],['5都市','対応エリア'],['4.8★','平均評価']].map(([n, l]) => (
                  <div key={l} style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: 22, fontWeight: 500, color: BRAND }}>{n}</div>
                    <div style={{ fontSize: 11, color: '#aaa', marginTop: 2 }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ background: '#fff', border: '0.5px solid #e5e5e5', borderRadius: 12, padding: '14px 18px', margin: '18px 0 14px' }}>
              <div style={{ fontSize: 12, color: '#aaa', marginBottom: 10 }}>ケータリングを検索</div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <select value={city} onChange={e => setCity(e.target.value)} style={{ flex: 1, minWidth: 130, padding: '8px 10px', border: '0.5px solid #ddd', borderRadius: 8, fontSize: 13, fontFamily: 'inherit', background: '#fff' }}>
                  <option value=''>都市を選択</option>
                  {['Toronto, ON','Vancouver, BC','Montreal, QC','Calgary, AB','Ottawa, ON'].map(c => <option key={c}>{c}</option>)}
                </select>
                <select value={cuisine} onChange={e => setCuisine(e.target.value)} style={{ flex: 1, minWidth: 130, padding: '8px 10px', border: '0.5px solid #ddd', borderRadius: 8, fontSize: 13, fontFamily: 'inherit', background: '#fff' }}>
                  <option value=''>すべてのジャンル</option>
                  {['Canadian','Asian','French','Vegan'].map(c => <option key={c}>{c}</option>)}
                </select>
                <Btn primary onClick={doSearch} style={{ padding: '8px 20px' }}>検索</Btn>
              </div>
            </div>

            <div style={{ fontSize: 13, color: '#aaa', marginBottom: 14 }}>{results.length} 件の事業者が見つかりました</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: 12 }}>
              {results.map(s => (
                <div key={s.id} onClick={() => setSelected(s)} style={{ background: '#fff', border: '0.5px solid #e5e5e5', borderRadius: 12, overflow: 'hidden', cursor: 'pointer' }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = BRAND}
                  onMouseLeave={e => e.currentTarget.style.borderColor = '#e5e5e5'}>
                  <div style={{ height: 100, background: '#f5f4f0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 46, position: 'relative' }}>
                    {s.emoji}
                    <span style={{ position: 'absolute', top: 8, right: 8, background: 'rgba(0,0,0,0.55)', color: '#fff', fontSize: 11, padding: '3px 8px', borderRadius: 20 }}>★ {s.rating}</span>
                  </div>
                  <div style={{ padding: '12px 14px' }}>
                    <div style={{ fontWeight: 500, fontSize: 14, marginBottom: 3 }}>{s.name}</div>
                    <div style={{ fontSize: 12, color: '#aaa', marginBottom: 8 }}>📍 {s.city}</div>
                    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginBottom: 10 }}>{s.tags.map((t, i) => <Tag key={t} label={t} type={s.tagType[i]} />)}</div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                      <span style={{ fontSize: 13, color: '#aaa' }}>C$<strong style={{ color: '#222' }}>{s.priceFrom}</strong>/人〜</span>
                      <span style={{ fontSize: 12, color: '#aaa' }}>{s.minGuests}名〜</span>
                    </div>
                    <button style={{ width: '100%', padding: 7, background: BRAND_LIGHT, color: BRAND, border: `0.5px solid #F7C1C1`, borderRadius: 7, cursor: 'pointer', fontSize: 12, fontFamily: 'inherit' }}>
                      詳細・見積依頼
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
}

// ══════════════════════════════════════════════════════
// 事業者ダッシュボード
// ══════════════════════════════════════════════════════

function ProviderApp({ user, onLogout }) {
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [menu, setMenu] = useState(INITIAL_PROVIDER_MENU);
  const [showAdd, setShowAdd] = useState(false);
  const [newItem, setNewItem] = useState({ name: '', desc: '', price: '' });

  const accept = id => setOrders(l => l.map(o => o.id === id ? { ...o, status: 'progress' } : o));
  const addItem = () => {
    if (!newItem.name || !newItem.price) return;
    setMenu(m => [...m, { id: Date.now(), name: newItem.name, desc: newItem.desc, price: `C$${newItem.price}` }]);
    setNewItem({ name: '', desc: '', price: '' });
    setShowAdd(false);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: '#f5f4f0' }}>
      <nav style={{ background: '#fff', borderBottom: '0.5px solid #e5e5e5', padding: '0 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 54, position: 'sticky', top: 0, zIndex: 100 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 28, height: 28, background: '#085041', borderRadius: 7, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 12, fontWeight: 500 }}>CL</div>
          <span style={{ fontSize: 15, fontWeight: 500 }}>CaterLink</span>
          <span style={{ fontSize: 11, padding: '2px 8px', background: '#E1F5EE', color: '#085041', borderRadius: 20 }}>事業者</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <span style={{ fontSize: 13, color: '#888' }}>👨‍🍳 {user.name}</span>
          <Btn onClick={onLogout} style={{ padding: '5px 14px', fontSize: 12 }}>ログアウト</Btn>
        </div>
      </nav>

      <main style={{ flex: 1, maxWidth: 860, margin: '0 auto', width: '100%', padding: '20px 16px 40px' }}>
        <div style={{ fontWeight: 500, fontSize: 17, marginBottom: 18 }}>事業者ダッシュボード</div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginBottom: 20 }}>
          {[['C$12,480','今月の売上','#222'],['38','受注数','#222'],['5','新規依頼',BRAND],['72%','リピート率','#222']].map(([v, l, c]) => (
            <div key={l} style={{ background: '#fff', border: '0.5px solid #e5e5e5', borderRadius: 10, padding: 14 }}>
              <div style={{ fontSize: 12, color: '#aaa', marginBottom: 4 }}>{l}</div>
              <div style={{ fontSize: 22, fontWeight: 500, color: c }}>{v}</div>
            </div>
          ))}
        </div>

        <div style={{ background: '#fff', border: '0.5px solid #e5e5e5', borderRadius: 12, padding: 18, marginBottom: 16 }}>
          <div style={{ fontWeight: 500, fontSize: 15, marginBottom: 14 }}>注文管理</div>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr>{['注文ID','企業名','内容','金額','ステータス',''].map(h => (
                <th key={h} style={{ textAlign: 'left', padding: '6px 8px', fontWeight: 400, color: '#aaa', fontSize: 12, borderBottom: '0.5px solid #eee' }}>{h}</th>
              ))}</tr>
            </thead>
            <tbody>
              {orders.map(o => (
                <tr key={o.id} style={{ borderBottom: '0.5px solid #f5f5f5' }}>
                  <td style={{ padding: '9px 8px', color: '#aaa', fontSize: 12 }}>{o.id}</td>
                  <td style={{ padding: '9px 8px' }}>{o.company}</td>
                  <td style={{ padding: '9px 8px', color: '#666' }}>{o.detail}</td>
                  <td style={{ padding: '9px 8px', fontWeight: 500 }}>{o.amount}</td>
                  <td style={{ padding: '9px 8px' }}><StatusBadge status={o.status} /></td>
                  <td style={{ padding: '9px 8px' }}>
                    {o.status === 'new' && <button onClick={() => accept(o.id)} style={{ padding: '4px 10px', background: BRAND_LIGHT, color: BRAND, border: `0.5px solid #F7C1C1`, borderRadius: 6, cursor: 'pointer', fontSize: 12, fontFamily: 'inherit' }}>承認</button>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div style={{ background: '#fff', border: '0.5px solid #e5e5e5', borderRadius: 12, padding: 18 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <span style={{ fontWeight: 500, fontSize: 15 }}>メニュー管理</span>
            <Btn green onClick={() => setShowAdd(true)} style={{ padding: '6px 14px', fontSize: 12 }}>＋ 追加</Btn>
          </div>
          {showAdd && (
            <div style={{ background: '#f9f8f5', borderRadius: 10, padding: 16, marginBottom: 14, border: '0.5px solid #e5e5e5' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 10 }}>
                <input value={newItem.name} onChange={e => setNewItem(x => ({ ...x, name: e.target.value }))} placeholder='メニュー名 *'
                  style={{ padding: '8px 10px', border: '0.5px solid #ddd', borderRadius: 7, fontSize: 13, fontFamily: 'inherit', outline: 'none' }} />
                <input type='number' value={newItem.price} onChange={e => setNewItem(x => ({ ...x, price: e.target.value }))} placeholder='価格 C$ *'
                  style={{ padding: '8px 10px', border: '0.5px solid #ddd', borderRadius: 7, fontSize: 13, fontFamily: 'inherit', outline: 'none' }} />
              </div>
              <input value={newItem.desc} onChange={e => setNewItem(x => ({ ...x, desc: e.target.value }))} placeholder='説明'
                style={{ width: '100%', padding: '8px 10px', border: '0.5px solid #ddd', borderRadius: 7, fontSize: 13, fontFamily: 'inherit', outline: 'none', marginBottom: 10, boxSizing: 'border-box' }} />
              <div style={{ display: 'flex', gap: 8 }}>
                <Btn green onClick={addItem} style={{ padding: '7px 18px' }}>追加する</Btn>
                <Btn onClick={() => setShowAdd(false)} style={{ padding: '7px 14px' }}>キャンセル</Btn>
              </div>
            </div>
          )}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {menu.map(m => (
              <div key={m.id} style={{ background: '#f9f8f5', borderRadius: 8, padding: '10px 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>{m.name}</div>
                  <div style={{ fontSize: 12, color: '#aaa' }}>{m.desc}</div>
                </div>
                <div style={{ fontSize: 13, fontWeight: 500, color: '#085041' }}>{m.price}</div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

// ══════════════════════════════════════════════════════
// 管理者画面
// ══════════════════════════════════════════════════════

function AdminApp({ user, onLogout, stores, onApprove, onReject }) {
  const pending = stores.filter(s => !s.verified);
  const verified = stores.filter(s => s.verified);
  const [rate, setRate] = useState(12);
  const [saved, setSaved] = useState(false);
  const saveRate = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: '#f5f4f0' }}>
      <nav style={{ background: '#1a1a2e', borderBottom: '0.5px solid #333', padding: '0 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 54, position: 'sticky', top: 0, zIndex: 100 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 28, height: 28, background: BRAND, borderRadius: 7, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 12, fontWeight: 500 }}>CL</div>
          <span style={{ fontSize: 15, fontWeight: 500, color: '#fff' }}>CaterLink</span>
          <span style={{ fontSize: 11, padding: '2px 8px', background: 'rgba(200,16,46,0.2)', color: '#ff8099', borderRadius: 20 }}>管理者</span>
          {pending.length > 0 && <span style={{ fontSize: 12, padding: '3px 10px', background: BRAND, color: '#fff', borderRadius: 20 }}>審査待ち {pending.length}件</span>}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <span style={{ fontSize: 13, color: '#aaa' }}>🛡️ {user.name}</span>
          <button onClick={onLogout} style={{ padding: '5px 14px', border: '0.5px solid #555', borderRadius: 7, background: 'transparent', cursor: 'pointer', fontSize: 12, fontFamily: 'inherit', color: '#aaa' }}>ログアウト</button>
        </div>
      </nav>

      <main style={{ flex: 1, maxWidth: 860, margin: '0 auto', width: '100%', padding: '20px 16px 40px' }}>
        <div style={{ fontWeight: 500, fontSize: 17, marginBottom: 18 }}>管理ダッシュボード</div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 10, marginBottom: 20 }}>
          {[[String(verified.length),'承認済み事業者','#222'],[String(pending.length),'審査待ち',pending.length > 0 ? BRAND : '#222'],['1,284','総ユーザー数','#222'],['C$248,000','月間GMV','#222'],['3','対応中の異議',BRAND]].map(([v, l, c]) => (
            <div key={l} style={{ background: '#fff', border: '0.5px solid #e5e5e5', borderRadius: 10, padding: 14 }}>
              <div style={{ fontSize: 11, color: '#aaa', marginBottom: 4 }}>{l}</div>
              <div style={{ fontSize: 18, fontWeight: 500, color: c }}>{v}</div>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <div style={{ background: '#fff', border: `0.5px solid ${pending.length > 0 ? '#F7C1C1' : '#e5e5e5'}`, borderRadius: 12, padding: 18 }}>
            <div style={{ fontSize: 13, fontWeight: 500, color: '#aaa', marginBottom: 12, textTransform: 'uppercase', letterSpacing: 0.5 }}>審査待ち ({pending.length}件)</div>
            {pending.length === 0
              ? <div style={{ color: '#aaa', fontSize: 13, padding: '24px 0', textAlign: 'center' }}>✅ 審査待ちはありません</div>
              : pending.map(s => (
                <div key={s.id} style={{ padding: '12px 0', borderBottom: '0.5px solid #f0f0f0' }}>
                  <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 3 }}>{s.emoji} {s.name}</div>
                  <div style={{ fontSize: 12, color: '#aaa', marginBottom: 6 }}>📍 {s.city} · {s.cuisine} · C${s.priceFrom}/人〜</div>
                  {s.tags.length > 0 && <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginBottom: 8 }}>{s.tags.map((t, i) => <Tag key={t} label={t} type={s.tagType[i]} />)}</div>}
                  {s.desc && <div style={{ fontSize: 12, color: '#777', lineHeight: 1.5, marginBottom: 8 }}>{s.desc.slice(0, 80)}...</div>}
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button onClick={() => onApprove(s.id)} style={{ padding: '5px 16px', background: '#E1F5EE', color: '#085041', border: '0.5px solid #9FE1CB', borderRadius: 6, cursor: 'pointer', fontSize: 12, fontFamily: 'inherit' }}>✓ 承認して掲載</button>
                    <button onClick={() => onReject(s.id)}  style={{ padding: '5px 14px', background: BRAND_LIGHT, color: BRAND, border: `0.5px solid #F7C1C1`, borderRadius: 6, cursor: 'pointer', fontSize: 12, fontFamily: 'inherit' }}>✕ 却下</button>
                  </div>
                </div>
              ))
            }
          </div>

          <div style={{ background: '#fff', border: '0.5px solid #e5e5e5', borderRadius: 12, padding: 18 }}>
            <div style={{ fontSize: 13, fontWeight: 500, color: '#aaa', marginBottom: 12, textTransform: 'uppercase', letterSpacing: 0.5 }}>手数料設定</div>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 14 }}>
              <span style={{ fontSize: 13, color: '#888' }}>手数料率</span>
              <input type='number' value={rate} onChange={e => setRate(e.target.value)} min='1' max='30'
                style={{ width: 70, padding: '7px 10px', border: '0.5px solid #ddd', borderRadius: 7, fontSize: 14, fontFamily: 'inherit', outline: 'none' }} />
              <span style={{ fontSize: 13, color: '#888' }}>%</span>
            </div>
            <div style={{ background: '#f9f8f5', borderRadius: 8, padding: 12, marginBottom: 16, fontSize: 13, color: '#666' }}>
              月間GMV C$248,000 × {rate}% = <strong style={{ color: BRAND }}>C${Math.round(248000 * rate / 100).toLocaleString()}</strong>
            </div>
            <Btn primary onClick={saveRate} style={{ padding: '8px 20px' }}>{saved ? '✅ 保存しました' : '保存する'}</Btn>

            <div style={{ marginTop: 20 }}>
              <div style={{ fontSize: 13, fontWeight: 500, color: '#aaa', marginBottom: 12, textTransform: 'uppercase', letterSpacing: 0.5 }}>通報・異議 (3件)</div>
              {[['Late delivery complaint','Client #4421'],['Menu item mismatch','Client #3897'],['Billing dispute','Caterer #0212']].map(([d, f]) => (
                <div key={d} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '9px 0', borderBottom: '0.5px solid #f0f0f0' }}>
                  <div>
                    <div style={{ fontSize: 13 }}>{d}</div>
                    <div style={{ fontSize: 12, color: '#aaa' }}>{f}</div>
                  </div>
                  <button style={{ padding: '4px 10px', border: '0.5px solid #ddd', borderRadius: 6, background: 'transparent', cursor: 'pointer', fontSize: 12, color: '#666', fontFamily: 'inherit' }}>対応する</button>
                </div>
              ))}
            </div>
          </div>

          <div style={{ background: '#fff', border: '0.5px solid #e5e5e5', borderRadius: 12, padding: 18, gridColumn: '1 / -1' }}>
            <div style={{ fontSize: 13, fontWeight: 500, color: '#aaa', marginBottom: 12, textTransform: 'uppercase', letterSpacing: 0.5 }}>掲載中の事業者 ({verified.length}件)</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 8 }}>
              {verified.map(s => (
                <div key={s.id} style={{ background: '#f9f8f5', borderRadius: 8, padding: '10px 12px' }}>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>{s.emoji} {s.name}</div>
                  <div style={{ fontSize: 12, color: '#aaa', marginTop: 2 }}>📍 {s.city}</div>
                  <div style={{ fontSize: 12, color: '#aaa' }}>★ {s.rating} · C${s.priceFrom}/人〜</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

// ══════════════════════════════════════════════════════
// ROOT APP
// ══════════════════════════════════════════════════════

export default function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [screen, setScreen] = useState('login');
  const [stores, setStores] = useState(INITIAL_STORES);

  const handleLogin    = user => { setCurrentUser(user); setScreen('app'); };
  const handleLogout   = ()   => { setCurrentUser(null); setScreen('login'); };
  const handleApprove  = id   => setStores(s => s.map(x => x.id === id ? { ...x, verified: true } : x));
  const handleReject   = id   => setStores(s => s.filter(x => x.id !== id));
  const handleRegister = newStore => setStores(s => [...s, newStore]);

  if (screen === 'register') return <RegisterPage onComplete={handleRegister} onBack={() => setScreen('login')} />;
  if (screen === 'login' || !currentUser) return <LoginPage onLogin={handleLogin} onGoRegister={() => setScreen('register')} />;

  if (currentUser.role === 'company')  return <CompanyApp  user={currentUser} onLogout={handleLogout} stores={stores} />;
  if (currentUser.role === 'provider') return <ProviderApp user={currentUser} onLogout={handleLogout} />;
  if (currentUser.role === 'admin')    return <AdminApp    user={currentUser} onLogout={handleLogout} stores={stores} onApprove={handleApprove} onReject={handleReject} />;
}
