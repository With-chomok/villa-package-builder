# Villa Paradise deployment — DO NOT deploy to the existing app

This folder is a Villa-only copy. The existing app (Guys Paradise + current Villa install)
must not receive a minor release of this code, or Guys Paradise will change too.

## Current identity in this copy (unchanged, from original repo)
- wix.config.json: appId = existing Customized Package Builder app, namespace
  @webexpert909/customized-package-builder-beta, codeIdentifier customized_package_builderBeta_
- src/extensions/site/widgets/.../customized-package-builder.extension.ts: existing widget extension id
- src/extensions/dashboard/pages/my-page/my-page.extension.ts: existing dashboard page extension id

## Before deploying as a NEW separate Villa app
1. Log in with Wix CLI as the app-owner account (`wix login` / CLI instructions in
   node_modules/@wix/cli/agents/instructions.md after npm install).
2. Create a NEW app (or reuse the empty Draft app found in dashboard only if CLI
   confirms it can be targeted) and let CLI generate fresh values. Update/replace:
   - wix.config.json: appId, projectId, namespace, codeIdentifier (new app's values)
   - widget extension id in customized-package-builder.extension.ts
   - dashboard page extension id in my-page.extension.ts (or remove dashboard page)
   - package.json name if desired (cosmetic)
   Do not hand-invent IDs; use CLI-generated ones.
3. In the NEW app's Wix Secrets Manager set STRIPE_SECRET_KEY and
   STRIPE_WEBHOOK_SECRET (values are not in this repo). Point a Stripe webhook
   at the new app's /api/stripe-webhook endpoint. Decide whether Villa uses the
   same Stripe account as Guys Paradise.
4. Deploy/release the new app, generate its Share install link, install ONLY on
   Villa Paradise, swap the widget on the Booking page, remove the old widget/app
   from Villa, and delete the old booking tool section before publishing.
5. Villa CMS collections already copied/adapted (Rentals 6/10/14, Packages,
   Upgrades, Activities, Orders schema). Confirm Orders fields accept checkout
   metadata (villa_1st filled, villa_2nd/3rd empty now).
6. Test in preview first: Sosua preselected, 6/10/14 buttons, no ranking,
   Gold package + service summary, deposit two decimals. Stop before payment,
   then one controlled live test only with client approval.

## Risks
- Stripe secrets/webhook are per-app; without them checkout fails.
- Thank-you path in widget is /thank-you; confirm that page exists on Villa or change it.
- HELP_LINK phone and "Guys Paradise Planning & Service Fee" label were kept
  unchanged per instructions; client may want Villa branding.
- 14BR card shows "Up to 14 guests" from CMS maxOccupancy; client has not
  confirmed max sharing capacity.
