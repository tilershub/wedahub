import { migrationRedirect } from './lib/migration.js'
import { defineMiddleware } from 'astro:middleware'
import { accountRole } from './lib/account-role.js'
import { createSupabaseServerClient } from './lib/supabase.server'

export const onRequest = defineMiddleware(async (context, next) => {
  const destination = migrationRedirect(context.url)
  if (destination) return context.redirect(destination, 301)
  // This endpoint authenticates the Supabase webhook signature, not a browser session.
  if (context.url.pathname === '/api/auth/send-sms') return next()
  // This endpoint authenticates an explicit bearer token in its own handler.
  if (context.url.pathname === '/api/mobile/jobs') return next()
  // Public sitemap contains no session-specific or private data.
  if (context.url.pathname === '/sitemap.xml' || context.url.pathname.replace(/\/$/, '') === '/calculators/ac-service-cost') return next()
  const supabase = createSupabaseServerClient(context.request, context.cookies)
  const { data: { user } } = await supabase.auth.getUser()
  context.locals.supabase = supabase
  context.locals.user = user
  context.locals.accountRole = () => rolePromise ||= accountRole(supabase, user)
  let rolePromise
  const response = await next()
  if (user) response.headers.set('Cache-Control', 'private, no-store')
  return response
})
