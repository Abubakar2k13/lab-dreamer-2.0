# Public repository release checklist

Before changing this repository from private to public:

- [ ] Remove `.env` and real environment values from every branch and commit.
- [ ] Rotate any credential that was ever committed, including Supabase service-role keys.
- [ ] Configure `VITE_SUPABASE_URL`, `VITE_SUPABASE_PROJECT_ID`, and `VITE_SUPABASE_PUBLISHABLE_KEY` in the deployment environment.
- [ ] Review and test Supabase RLS policies against anonymous and authenticated users.
- [ ] Verify shared-template rows cannot expose `user_id` or unintended fields.
- [ ] Review leaderboard insert/update permissions and server-side score validation.
- [ ] Enable branch protection on `main`.
- [ ] Enable Dependabot alerts and secret scanning.
- [ ] Require pull-request review and passing CI before merge.
- [ ] Review all open PR comments and close or delete branches containing sensitive preview data.

The project can use the Supabase publishable key in browser code only because that key is expected to be public. Database security must come from RLS and narrowly scoped policies, not by hiding that key.
