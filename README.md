# StyleNestFinds — Cloudflare Pages

## Deploy Steps

### Step 1 — Cloudflare account banao
https://dash.cloudflare.com/sign-up pe jao, free account bana lo.

### Step 2 — KV Namespace banao (products store karne ke liye)
1. Cloudflare dashboard → **Workers & Pages** → **KV**
2. **Create a namespace** pe click karo
3. Naam do: `PRODUCTS_KV`
4. Create karo — ek ID milega, woh copy karo

### Step 3 — GitHub pe repo upload karo
Is folder ke saare files GitHub pe upload karo (README mein likha hai pehle).

### Step 4 — Cloudflare Pages pe deploy karo
1. Cloudflare dashboard → **Workers & Pages** → **Create application** → **Pages** → **Connect to Git**
2. GitHub repo select karo
3. Build settings:
   - **Framework preset:** None
   - **Build command:** (khali chhod do)
   - **Build output directory:** `public`
4. **Save and Deploy**

### Step 5 — KV aur Password connect karo
Deploy hone ke baad:
1. Pages project → **Settings** → **Functions** → **KV namespace bindings**
2. **Add binding**: Variable name = `PRODUCTS_KV`, KV namespace = jo banaya tha
3. **Settings** → **Environment variables** → Add: `ADMIN_PASSWORD` = tera password
4. **Deployments** tab se **Retry deploy** karo

### Step 6 — Live!
- Storefront: `https://your-site.pages.dev`
- Admin: `https://your-site.pages.dev/admin.html`
