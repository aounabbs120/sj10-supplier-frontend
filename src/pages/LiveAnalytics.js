import React, { useState, useEffect, useCallback } from 'react';
import {
  Activity, Users, Bot, Eye, ShoppingCart, Search, MapPin,
  Smartphone, Monitor, RefreshCw, Clock, HardDrive, X, Globe, ShieldAlert
} from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import {
  getAnalyticsLive, getAnalyticsOverview, getAnalyticsSessions,
  getAnalyticsBots, flushAnalyticsNow
} from '../services/adminService';

const cardBox = {
  background: '#fff', borderRadius: '18px', border: '1px solid #e2e8f0',
  padding: '18px', boxShadow: '0 2px 10px rgba(0,0,0,0.02)'
};

const pillBtn = (active) => ({
  padding: '8px 14px', borderRadius: '10px', border: '1px solid ' + (active ? '#2563eb' : '#e2e8f0'),
  background: active ? '#2563eb' : '#fff', color: active ? '#fff' : '#475569',
  fontWeight: '700', fontSize: '12.5px', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '6px'
});

const LiveAnalytics = () => {
  const [tab, setTab] = useState('live');
  const [live, setLive] = useState(null);
  const [overview, setOverview] = useState(null);
  const [range, setRange] = useState('today');
  const [sessionsData, setSessionsData] = useState(null);
  const [sessionDate, setSessionDate] = useState(() => new Date(Date.now() + 5 * 3600000).toISOString().slice(0, 10));
  const [sessionType, setSessionType] = useState('all');
  const [sessionSearch, setSessionSearch] = useState('');
  const [botsData, setBotsData] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [flushing, setFlushing] = useState(false);

  const loadLive = useCallback(async () => {
    try { setLive(await getAnalyticsLive()); } catch (e) {}
  }, []);

  const loadOverview = useCallback(async () => {
    try { setOverview(await getAnalyticsOverview({ range })); } catch (e) {}
  }, [range]);

  const loadSessions = useCallback(async () => {
    try { setSessionsData(await getAnalyticsSessions({ date: sessionDate, type: sessionType, search: sessionSearch })); } catch (e) {}
  }, [sessionDate, sessionType, sessionSearch]);

  const loadBots = useCallback(async () => {
    try { setBotsData(await getAnalyticsBots({ date: sessionDate })); } catch (e) {}
  }, [sessionDate]);

  useEffect(() => {
    loadLive();
    const t = setInterval(loadLive, 8000);
    return () => clearInterval(t);
  }, [loadLive]);

  useEffect(() => { if (tab === 'overview') loadOverview(); }, [tab, loadOverview]);
  useEffect(() => { if (tab === 'sessions') loadSessions(); }, [tab, loadSessions]);
  useEffect(() => { if (tab === 'bots') loadBots(); }, [tab, loadBots]);

  const handleFlush = async () => {
    setFlushing(true);
    try {
      await flushAnalyticsNow();
      alert('Flushed Hot & Compacted Expired Cold Logs to Cloudflare R2!');
      loadLive();
      if (tab === 'sessions') loadSessions();
    } catch (e) {
      alert('Flush error: ' + e.message);
    } finally {
      setFlushing(false);
    }
  };

  return (
    <div style={{ padding: '10px 0 90px 0', maxWidth: '1250px', margin: '0 auto' }}>
      {/* HEADER */}
      <div style={{ ...cardBox, marginBottom: '18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ background: '#eff6ff', padding: '10px', borderRadius: '12px' }}><Activity color="#2563eb" /></div>
          <div>
            <h1 style={{ margin: 0, fontSize: '20px', fontWeight: '800' }}>SJ10 Live Traffic & Bot Monitor</h1>
            <p style={{ margin: 0, fontSize: '12px', color: '#64748b' }}>Real Humans vs Bots • Hot (24h) & Cold (Lifetime) R2 Storage</p>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button onClick={loadLive} style={pillBtn(false)}><RefreshCw size={14} /> Refresh</button>
          <button onClick={handleFlush} disabled={flushing} style={{ ...pillBtn(true), background: '#0f172a', borderColor: '#0f172a' }}>
            <HardDrive size={14} /> {flushing ? 'Syncing R2...' : 'Flush & Compact R2'}
          </button>
        </div>
      </div>

      {/* TABS */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '18px', flexWrap: 'wrap' }}>
        <button onClick={() => setTab('live')} style={pillBtn(tab === 'live')}><Users size={15} /> Live Humans ({live?.online_now || 0})</button>
        <button onClick={() => setTab('overview')} style={pillBtn(tab === 'overview')}><Eye size={15} /> Overview & Charts</button>
        <button onClick={() => setTab('sessions')} style={pillBtn(tab === 'sessions')}><HardDrive size={15} /> Hot & Cold Logs</button>
        <button onClick={() => setTab('bots')} style={pillBtn(tab === 'bots')}><Bot size={15} /> Bots Monitor ({live?.bots_today || 0})</button>
      </div>

      {/* TAB 1: LIVE HUMANS */}
      {tab === 'live' && (
        <div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '12px', marginBottom: '18px' }}>
            <div style={cardBox}><div style={{ fontSize: '11px', color: '#64748b', fontWeight: '700' }}>ONLINE NOW (HUMANS)</div><div style={{ fontSize: '28px', fontWeight: '900', color: '#10b981' }}>{live?.online_now || 0}</div></div>
            <div style={cardBox}><div style={{ fontSize: '11px', color: '#64748b', fontWeight: '700' }}>SIGNED-IN USERS</div><div style={{ fontSize: '28px', fontWeight: '900', color: '#2563eb' }}>{live?.logged_in_online || 0}</div></div>
            <div style={cardBox}><div style={{ fontSize: '11px', color: '#64748b', fontWeight: '700' }}>GUEST VISITORS</div><div style={{ fontSize: '28px', fontWeight: '900', color: '#f97316' }}>{live?.guest_online || 0}</div></div>
            <div style={cardBox}><div style={{ fontSize: '11px', color: '#64748b', fontWeight: '700' }}>LAST 24H HUMANS</div><div style={{ fontSize: '28px', fontWeight: '900', color: '#0f172a' }}>{live?.rolling_windows?.last_24h?.unique_visitors || 0}</div></div>
            <div style={cardBox}><div style={{ fontSize: '11px', color: '#64748b', fontWeight: '700' }}>BOT HITS TODAY</div><div style={{ fontSize: '28px', fontWeight: '900', color: '#8b5cf6' }}>{live?.bots_today || 0}</div></div>
          </div>

          <div style={cardBox}>
            <h3 style={{ margin: '0 0 14px', fontSize: '16px', fontWeight: '800' }}>Active Human Sessions Right Now</h3>
            {(!live?.live_users || live.live_users.length === 0) ? (
              <p style={{ color: '#94a3b8', fontSize: '14px' }}>No active human shoppers right now (waiting for live interaction)...</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {live.live_users.map((u) => (
                  <div key={u.session_id} onClick={() => setSelectedUser(u)} style={{ padding: '14px', borderRadius: '14px', border: '1px solid #e2e8f0', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', background: '#f8fafc' }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                        <span style={{ width: '9px', height: '9px', borderRadius: '50%', background: u.live_status === 'active' ? '#10b981' : '#f59e0b' }} />
                        <strong style={{ fontSize: '14px', color: '#0f172a' }}>
                          {u.is_logged_in ? (u.user?.full_name + ' (ID: ' + u.user?.id?.slice(0, 8) + ')') : ('Guest (' + u.visitor_id + ')')}
                        </strong>
                        <span style={{ fontSize: '10px', fontWeight: '800', padding: '2px 8px', borderRadius: '12px', background: u.is_logged_in ? '#dbeafe' : '#ffedd5', color: u.is_logged_in ? '#1d4ed8' : '#c2410c' }}>
                          {u.is_logged_in ? 'SIGNED IN' : 'GUEST'}
                        </span>
                      </div>
                      <div style={{ fontSize: '12px', color: '#475569', marginTop: '4px' }}>
                        Viewing: <strong>{u.current_page}</strong> • <MapPin size={11} /> {u.location?.city || 'Pakistan'} {u.network?.isp ? '(' + u.network.isp + ')' : ''}
                      </div>
                    </div>
                    <div style={{ textAlign: 'right', fontSize: '12px', color: '#64748b' }}>
                      <div>{u.device?.type === 'Mobile' ? <Smartphone size={13} /> : <Monitor size={13} />} {u.device?.model || u.device?.os} • {u.device?.browser}</div>
                      <div>{u.pageviews} pages • {u.duration_sec}s</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: OVERVIEW & CHARTS */}
      {tab === 'overview' && (
        <div>
          <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
            {['2h', '6h', '24h', 'today', '7d', '30d', '1y'].map((r) => (
              <button key={r} onClick={() => setRange(r)} style={pillBtn(range === r)}>{r.toUpperCase()}</button>
            ))}
          </div>

          {overview && (
            <>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '12px', marginBottom: '18px' }}>
                <div style={cardBox}><div style={{ fontSize: '11px', color: '#64748b', fontWeight: '700' }}>VISITORS</div><div style={{ fontSize: '24px', fontWeight: '900' }}>{overview.totals?.unique_visitors || 0}</div></div>
                <div style={cardBox}><div style={{ fontSize: '11px', color: '#64748b', fontWeight: '700' }}>PAGEVIEWS</div><div style={{ fontSize: '24px', fontWeight: '900' }}>{overview.totals?.pageviews || 0}</div></div>
                <div style={cardBox}><div style={{ fontSize: '11px', color: '#64748b', fontWeight: '700' }}>PRODUCT VIEWS</div><div style={{ fontSize: '24px', fontWeight: '900', color: '#2563eb' }}>{overview.totals?.product_views || 0}</div></div>
                <div style={cardBox}><div style={{ fontSize: '11px', color: '#64748b', fontWeight: '700' }}>ADD TO CART</div><div style={{ fontSize: '24px', fontWeight: '900', color: '#f97316' }}>{overview.totals?.add_to_cart || 0}</div></div>
                <div style={cardBox}><div style={{ fontSize: '11px', color: '#64748b', fontWeight: '700' }}>ORDERS PLACED</div><div style={{ fontSize: '24px', fontWeight: '900', color: '#10b981' }}>{overview.totals?.order_placed || 0}</div></div>
              </div>

              <div style={{ ...cardBox, marginBottom: '18px', height: '300px' }}>
                <h3 style={{ margin: '0 0 10px', fontSize: '15px', fontWeight: '800' }}>Human Traffic vs Product Views</h3>
                <ResponsiveContainer width="100%" height="88%">
                  <AreaChart data={overview.series || []}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="label" fontSize={11} />
                    <YAxis fontSize={11} />
                    <Tooltip />
                    <Area type="monotone" dataKey="visitors" stroke="#2563eb" fill="#bfdbfe" name="Humans" />
                    <Area type="monotone" dataKey="product_views" stroke="#10b981" fill="#bbf7d0" name="Product Views" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
                <div style={cardBox}>
                  <h4 style={{ margin: '0 0 10px', fontWeight: '800' }}>Top Viewed Products</h4>
                  {(overview.top_products || []).slice(0, 10).map((p, i) => (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12.5px', padding: '6px 0', borderBottom: '1px solid #f1f5f9' }}>
                      <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '80%' }}>{p.title}</span>
                      <strong>{p.views}</strong>
                    </div>
                  ))}
                </div>
                <div style={cardBox}>
                  <h4 style={{ margin: '0 0 10px', fontWeight: '800' }}>Top Searches & 0-Results</h4>
                  {(overview.zero_result_searches || []).slice(0, 5).map((z, i) => (
                    <div key={'z' + i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12.5px', padding: '6px 0', color: '#dc2626', borderBottom: '1px solid #fef2f2' }}>
                      <span>0-Results: "{z.query}"</span><strong>{z.count}</strong>
                    </div>
                  ))}
                  {(overview.top_searches || []).slice(0, 8).map((s, i) => (
                    <div key={'s' + i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12.5px', padding: '6px 0', borderBottom: '1px solid #f1f5f9' }}>
                      <span>"{s.query}"</span><strong>{s.count}</strong>
                    </div>
                  ))}
                </div>
                <div style={cardBox}>
                  <h4 style={{ margin: '0 0 10px', fontWeight: '800' }}>Top Cities & Devices</h4>
                  {Object.entries(overview.cities || {}).slice(0, 8).map(([c, n]) => (
                    <div key={c} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12.5px', padding: '5px 0' }}><span>{c}</span><strong>{n}</strong></div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {/* TAB 3: HOT & COLD LOGS */}
      {tab === 'sessions' && (
        <div style={cardBox}>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '16px', alignItems: 'center' }}>
            <input type="date" value={sessionDate} onChange={(e) => setSessionDate(e.target.value)} style={{ width: 'auto', padding: '8px 12px' }} />
            <select value={sessionType} onChange={(e) => setSessionType(e.target.value)} style={{ width: 'auto', padding: '8px 12px' }}>
              <option value="all">All Users</option>
              <option value="logged_in">Signed-In Users Only</option>
              <option value="guest">Guests Only</option>
            </select>
            <input placeholder="Search ID, name, city..." value={sessionSearch} onChange={(e) => setSessionSearch(e.target.value)} style={{ flex: 1, minWidth: '180px', padding: '8px 12px' }} />
            <span style={{ padding: '6px 12px', borderRadius: '20px', fontSize: '11px', fontWeight: '800', background: (sessionsData?.storage_tier || '').startsWith('COLD') ? '#e0f2fe' : '#fff7ed', color: (sessionsData?.storage_tier || '').startsWith('COLD') ? '#0369a1' : '#c2410c' }}>
              Tier: {sessionsData?.storage_tier || '...'}
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {(sessionsData?.sessions || []).map((s) => (
              <div key={s.session_id} onClick={() => setSelectedUser(s)} style={{ padding: '12px', borderRadius: '12px', border: '1px solid #e2e8f0', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
                <div>
                  <strong>{s.is_logged_in ? (s.user?.full_name + ' (' + s.user?.email + ')') : ('Guest: ' + s.visitor_id)}</strong>
                  <div style={{ fontSize: '12px', color: '#64748b' }}>{s.location?.city} • {s.device?.type} / {s.device?.os} • {s.referrer}</div>
                </div>
                <div style={{ textAlign: 'right', fontSize: '12px', color: '#475569' }}>
                  <div>{s.pageviews} views • {s.duration_sec}s</div>
                  <div style={{ fontSize: '11px', color: '#94a3b8' }}>{new Date(s.entry_time).toLocaleTimeString()}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: BOTS MONITOR */}
      {tab === 'bots' && (
        <div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px', marginBottom: '18px' }}>
            <div style={cardBox}>
              <h3 style={{ margin: '0 0 12px', fontSize: '15px', fontWeight: '800' }}>Bot Breakdown ({botsData?.total || 0} Total)</h3>
              {Object.entries(botsData?.breakdown || {}).map(([name, cnt]) => (
                <div key={name} style={{ display: 'flex', justifyContent: 'space-between', padding: '7px 0', borderBottom: '1px solid #f1f5f9', fontSize: '13px' }}>
                  <span>{name}</span><strong>{cnt}</strong>
                </div>
              ))}
            </div>
            <div style={cardBox}>
              <h3 style={{ margin: '0 0 12px', fontSize: '15px', fontWeight: '800' }}>Top Crawled URLs by Bots</h3>
              {(botsData?.top_paths || []).slice(0, 12).map((p, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '7px 0', borderBottom: '1px solid #f1f5f9', fontSize: '12.5px' }}>
                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '80%' }}>{p.path}</span><strong>{p.count}</strong>
                </div>
              ))}
            </div>
          </div>

          <div style={cardBox}>
            <h3 style={{ margin: '0 0 12px', fontSize: '15px', fontWeight: '800' }}>Recent Bot Hits (Live Log)</h3>
            {(botsData?.recent || []).slice(0, 30).map((b, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #f8fafc', fontSize: '12px', gap: '10px' }}>
                <span><strong style={{ color: '#7c3aed' }}>[{b.bot}]</strong> {b.path}</span>
                <span style={{ color: '#94a3b8', whiteSpace: 'nowrap' }}>{b.ip} • {new Date(b.time).toLocaleTimeString()}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* DETAIL TIMELINE MODAL */}
      {selectedUser && (
        <div onClick={() => setSelectedUser(null)} style={{ position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.6)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
          <div onClick={(e) => e.stopPropagation()} style={{ background: '#fff', borderRadius: '22px', width: '100%', maxWidth: '600px', maxHeight: '85vh', overflowY: 'auto', padding: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
              <h2 style={{ margin: 0, fontSize: '18px', fontWeight: '800' }}>
                {selectedUser.is_logged_in ? selectedUser.user?.full_name : 'Guest: ' + selectedUser.visitor_id}
              </h2>
              <X size={22} onClick={() => setSelectedUser(null)} style={{ cursor: 'pointer' }} />
            </div>
            <div style={{ background: '#f8fafc', padding: '12px', borderRadius: '12px', fontSize: '12.5px', marginBottom: '16px', lineHeight: '1.7' }}>
              <div><strong>ID:</strong> {selectedUser.is_logged_in ? selectedUser.user?.id : selectedUser.visitor_id}</div>
              {selectedUser.user?.email && <div><strong>Email / Phone:</strong> {selectedUser.user.email} • {selectedUser.user.phone_number || 'N/A'}</div>}
              <div><strong>Location & ISP:</strong> {selectedUser.location?.full_path || selectedUser.location?.city} • {selectedUser.network?.isp || selectedUser.network?.ip || 'N/A'}</div>
              <div><strong>Device:</strong> {selectedUser.device?.model || selectedUser.device?.os} • {selectedUser.device?.browser} • {selectedUser.device?.gpu || ''}</div>
            </div>
            {selectedUser.timeline && selectedUser.timeline.length > 0 ? (
              <div>
                <h4 style={{ margin: '0 0 10px' }}>Activity Timeline</h4>
                {selectedUser.timeline.map((ev, idx) => (
                  <div key={idx} style={{ padding: '8px 10px', borderLeft: '3px solid #2563eb', background: '#f8fafc', marginBottom: '8px', borderRadius: '6px', fontSize: '12.5px' }}>
                    <strong>[{ev.type}]</strong> {ev.label}
                    <div style={{ fontSize: '10.5px', color: '#94a3b8' }}>{new Date(ev.time).toLocaleTimeString()}</div>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ color: '#64748b', fontSize: '13px' }}>Cold Compact Record (Full timeline auto-removed after 24 hours).</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default LiveAnalytics;
