# Supabase Backend Setup for Myalo Behavioral Health

This guide will help you set up a complete Supabase backend for your Myalo Behavioral Health application.

## 🚀 Quick Start

### 1. Create Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign up/login
2. Click "New Project"
3. Choose your organization
4. Enter project details:
   - **Name**: `myalo-behavioral-health`
   - **Database Password**: Generate a strong password
   - **Region**: Choose closest to your users
5. Click "Create new project"

### 2. Get Project Credentials

1. Go to **Settings** → **API**
2. Copy your:
   - **Project URL** (looks like: `https://xyz.supabase.co`)
   - **anon public** key (starts with `eyJ...`)

### 3. Configure Environment Variables

1. Copy `env.example` to `.env`:
   ```bash
   cp env.example .env
   ```

2. Update `.env` with your Supabase credentials:
   ```env
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your_anon_key_here
   ```

### 4. Set Up Database Schema

1. Go to **SQL Editor** in your Supabase dashboard
2. Copy the contents of `supabase-schema.sql`
3. Paste and run the SQL to create all tables, policies, and sample data

### 5. Configure Authentication

1. Go to **Authentication** → **Settings**
2. Configure **Site URL**: `http://localhost:5173` (for development)
3. Add **Redirect URLs**:
   - `http://localhost:5173/dashboard`
   - `http://localhost:5173/auth/callback`
   - Your production domain when ready

### 6. Enable Email Authentication

1. Go to **Authentication** → **Settings** → **Auth Providers**
2. Enable **Email** provider
3. Configure **SMTP settings** (optional, for custom emails)

### 7. Enable Phone Authentication (Optional)

1. In **Auth Providers**, enable **Phone** provider
2. Configure **Twilio** or **MessageBird** for SMS

## 🗄️ Database Schema Overview

### Core Tables

- **`profiles`** - User profile information
- **`intake_forms`** - Patient intake form data
- **`screening_results`** - Mental health screening results
- **`appointments`** - Appointment scheduling
- **`blog_posts`** - Blog content management
- **`providers`** - Healthcare provider information
- **`treatment_plans`** - Patient treatment plans

### Security Features

- **Row Level Security (RLS)** enabled on all user tables
- **Policies** ensure users can only access their own data
- **Authentication** handled by Supabase Auth
- **Data validation** through database constraints

## 🔧 Usage Examples

### Authentication

```typescript
import { useAuth } from './contexts/AuthContext'

const { user, signIn, signUp, signOut } = useAuth()

// Sign up
await signUp('user@example.com', 'password123', {
  first_name: 'John',
  last_name: 'Doe'
})

// Sign in
await signIn('user@example.com', 'password123')

// Sign out
await signOut()
```

### Saving Intake Forms

```typescript
import { useIntakeForm } from './hooks/useIntakeForm'

const { saveIntakeForm, submitIntakeForm } = useIntakeForm()

// Save as draft
await saveIntakeForm(formData, 'draft')

// Submit for review
await submitIntakeForm(formData)
```

### Managing Appointments

```typescript
import { useAppointments } from './hooks/useAppointments'

const { createAppointment, getUpcomingAppointments } = useAppointments()

// Create appointment
await createAppointment(
  'consultation',
  '2024-03-20T10:00:00Z',
  60,
  'Initial consultation'
)

// Get upcoming appointments
const { data: appointments } = await getUpcomingAppointments()
```

## 🔒 Security Best Practices

1. **Environment Variables**: Never commit `.env` files
2. **RLS Policies**: All user data is protected by row-level security
3. **API Keys**: Use anon key for client-side, service role for server-side
4. **HTTPS**: Always use HTTPS in production
5. **Password Policy**: Configure strong password requirements

## 📱 Real-time Features

Supabase provides real-time subscriptions for:
- Appointment updates
- New screening results
- Treatment plan changes
- Provider notifications

Example:
```typescript
const subscription = supabase
  .channel('appointments')
  .on('postgres_changes', {
    event: '*',
    schema: 'public',
    table: 'appointments',
    filter: `user_id=eq.${user.id}`
  }, (payload) => {
    console.log('Appointment updated:', payload)
  })
  .subscribe()
```

## 🚀 Deployment

### Vercel/Netlify
1. Add environment variables in your hosting platform
2. Deploy your React app
3. Update Supabase redirect URLs to your production domain

### Database Migrations
- Use Supabase CLI for version control
- Run migrations in staging before production
- Backup database before major changes

## 🛠️ Development Tools

### Supabase CLI
```bash
npm install -g supabase
supabase login
supabase init
supabase start
```

### Database Management
- **Table Editor**: Visual database management
- **SQL Editor**: Run custom queries
- **API Docs**: Auto-generated API documentation
- **Logs**: Monitor API usage and errors

## 📊 Monitoring & Analytics

1. **Dashboard**: Monitor project health
2. **Logs**: Track API requests and errors
3. **Metrics**: Database performance and usage
4. **Alerts**: Set up notifications for issues

## 🔧 Troubleshooting

### Common Issues

1. **CORS Errors**: Check redirect URLs in auth settings
2. **RLS Errors**: Verify user is authenticated and policies are correct
3. **Connection Issues**: Check environment variables and network
4. **Rate Limits**: Monitor API usage in dashboard

### Getting Help

- [Supabase Documentation](https://supabase.com/docs)
- [Community Discord](https://discord.supabase.com)
- [GitHub Issues](https://github.com/supabase/supabase/issues)

## 🎯 Next Steps

1. **Set up file storage** for document uploads
2. **Configure email templates** for notifications
3. **Add payment integration** for appointments
4. **Implement real-time chat** for provider communication
5. **Set up analytics** for usage tracking

---

**Need help?** Check the [Supabase documentation](https://supabase.com/docs) or reach out to the community!