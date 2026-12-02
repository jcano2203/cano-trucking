// ============================================================================
// Cano's Trucking: cloud.js
// Talks to the Supabase database: login, loading records, saving, deleting,
// and listening for new loads (for example, ones the dispatch automation adds).
// app.js only calls the small "Cloud" object below.
// ============================================================================
const Cloud = (() => {
  const C = window.CANO_CONFIG || {};
  const on = !!(C.SUPABASE_URL && C.SUPABASE_KEY && window.supabase);
  const db = on ? window.supabase.createClient(C.SUPABASE_URL, C.SUPABASE_KEY) : null;

  // The app says "from"/"to"; the database says "from_yard"/"to_yard".
  const loadIn = (r) => ({
    id: r.id,
    date: r.date,
    due: r.due || "",
    client: r.client || "",
    container: r.container || "",
    pickup: r.pickup || "",
    from: r.from_yard || "",
    to: r.to_yard || "",
    pay: +r.pay || 0,
    miles: +r.miles || 0,
    fuel: +r.fuel || 0,
    tolls: +r.tolls || 0,
    other: +r.other || 0,
    status: r.status || "up",
    scan: !!r.scan,
    source: r.source || "app",
  });
  const loadOut = (x) => ({
    id: x.id,
    date: x.date,
    due: x.due || "",
    client: x.client || "",
    container: x.container || "",
    pickup: x.pickup || "",
    from_yard: x.from || "",
    to_yard: x.to || "",
    pay: +x.pay || 0,
    miles: +x.miles || 0,
    fuel: +x.fuel || 0,
    tolls: +x.tolls || 0,
    other: +x.other || 0,
    status: x.status || "up",
    scan: !!x.scan,
    source: x.source || "app",
  });
  const expIn = (r) => ({
    id: r.id,
    date: r.date,
    cat: r.cat || "Other",
    amt: +r.amt || 0,
    note: r.note || "",
    scan: !!r.scan,
  });
  const expOut = (x) => ({
    id: x.id,
    date: x.date,
    cat: x.cat || "Other",
    amt: +x.amt || 0,
    note: x.note || "",
    scan: !!x.scan,
  });
  const must = ({ data, error }) => {
    if (error) throw error;
    return data;
  };

  return {
    on,
    async session() {
      if (!on) return null;
      const { data } = await db.auth.getSession();
      return data.session;
    },
    async signIn(email, password) {
      const { error } = await db.auth.signInWithPassword({ email, password });
      if (error) throw error;
    },
    async signOut() {
      await db.auth.signOut();
    },
    async loadAll() {
      const [L, E] = await Promise.all([
        db.from("loads").select("*").order("date"),
        db.from("expenses").select("*").order("date"),
      ]);
      return { L: must(L).map(loadIn), E: must(E).map(expIn) };
    },
    async saveLoad(x) {
      must(await db.from("loads").upsert(loadOut(x)));
    },
    async saveExp(x) {
      must(await db.from("expenses").upsert(expOut(x)));
    },
    async dropLoad(id) {
      must(await db.from("loads").delete().eq("id", id));
    },
    async dropExp(id) {
      must(await db.from("expenses").delete().eq("id", id));
    },
    // Calls back whenever any load or expense changes (from any device or Make).
    listen(cb) {
      db.channel("cano")
        .on("postgres_changes", { event: "*", schema: "public", table: "loads" }, cb)
        .on("postgres_changes", { event: "*", schema: "public", table: "expenses" }, cb)
        .subscribe();
    },
  };
})();
