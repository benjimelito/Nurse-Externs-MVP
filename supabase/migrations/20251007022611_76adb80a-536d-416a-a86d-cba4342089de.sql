-- Create notifications table
CREATE TABLE public.notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  type TEXT NOT NULL,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  priority TEXT NOT NULL DEFAULT 'medium',
  category TEXT NOT NULL,
  extern_id TEXT,
  related_entity_id TEXT,
  related_entity_type TEXT,
  action_required BOOLEAN DEFAULT false,
  action_url TEXT,
  is_read BOOLEAN DEFAULT false,
  read_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  expires_at TIMESTAMP WITH TIME ZONE
);

-- Create feedback_submissions table
CREATE TABLE public.feedback_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  extern_id TEXT NOT NULL,
  submitted_by_user_id UUID NOT NULL,
  submitted_by_name TEXT NOT NULL,
  submission_type TEXT NOT NULL,
  rating DECIMAL(2,1),
  feedback_text TEXT,
  skills_assessed JSONB,
  areas_of_strength TEXT,
  areas_for_improvement TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create automation_rules table
CREATE TABLE public.automation_rules (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  rule_name TEXT NOT NULL,
  rule_type TEXT NOT NULL,
  trigger_condition TEXT NOT NULL,
  trigger_value JSONB,
  notification_template TEXT NOT NULL,
  recipients JSONB NOT NULL,
  is_active BOOLEAN DEFAULT true,
  last_triggered_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create check_in_schedule table
CREATE TABLE public.check_in_schedule (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  extern_id TEXT NOT NULL,
  scheduled_by_user_id UUID NOT NULL,
  scheduled_date TIMESTAMP WITH TIME ZONE NOT NULL,
  check_in_type TEXT NOT NULL,
  status TEXT DEFAULT 'scheduled',
  completed_at TIMESTAMP WITH TIME ZONE,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create alert_escalations table
CREATE TABLE public.alert_escalations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  extern_id TEXT NOT NULL,
  alert_type TEXT NOT NULL,
  severity TEXT NOT NULL,
  triggered_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  escalated_to_user_ids UUID[],
  acknowledged_by_user_id UUID,
  acknowledged_at TIMESTAMP WITH TIME ZONE,
  resolved_at TIMESTAMP WITH TIME ZONE,
  resolution_notes TEXT
);

-- Enable Row Level Security
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.feedback_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.automation_rules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.check_in_schedule ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.alert_escalations ENABLE ROW LEVEL SECURITY;

-- RLS Policies for notifications
CREATE POLICY "Users can view their own notifications"
  ON public.notifications FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own notifications"
  ON public.notifications FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "System can insert notifications"
  ON public.notifications FOR INSERT
  WITH CHECK (true);

-- RLS Policies for feedback_submissions
CREATE POLICY "Users can view feedback they submitted"
  ON public.feedback_submissions FOR SELECT
  USING (auth.uid() = submitted_by_user_id);

CREATE POLICY "Users can create feedback"
  ON public.feedback_submissions FOR INSERT
  WITH CHECK (auth.uid() = submitted_by_user_id);

-- RLS Policies for automation_rules
CREATE POLICY "Users can view automation rules"
  ON public.automation_rules FOR SELECT
  USING (true);

CREATE POLICY "Admin users can manage automation rules"
  ON public.automation_rules FOR ALL
  USING (true);

-- RLS Policies for check_in_schedule
CREATE POLICY "Users can view check-ins they scheduled"
  ON public.check_in_schedule FOR SELECT
  USING (auth.uid() = scheduled_by_user_id);

CREATE POLICY "Users can create check-in schedules"
  ON public.check_in_schedule FOR INSERT
  WITH CHECK (auth.uid() = scheduled_by_user_id);

CREATE POLICY "Users can update check-ins they scheduled"
  ON public.check_in_schedule FOR UPDATE
  USING (auth.uid() = scheduled_by_user_id);

-- RLS Policies for alert_escalations
CREATE POLICY "Users can view alerts escalated to them"
  ON public.alert_escalations FOR SELECT
  USING (auth.uid() = ANY(escalated_to_user_ids) OR auth.uid() = acknowledged_by_user_id);

CREATE POLICY "System can create alerts"
  ON public.alert_escalations FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Users can update alerts they acknowledge"
  ON public.alert_escalations FOR UPDATE
  USING (auth.uid() = ANY(escalated_to_user_ids));

-- Create indexes for performance
CREATE INDEX idx_notifications_user_id ON public.notifications(user_id);
CREATE INDEX idx_notifications_is_read ON public.notifications(is_read);
CREATE INDEX idx_notifications_created_at ON public.notifications(created_at DESC);
CREATE INDEX idx_feedback_extern_id ON public.feedback_submissions(extern_id);
CREATE INDEX idx_check_in_extern_id ON public.check_in_schedule(extern_id);
CREATE INDEX idx_check_in_scheduled_date ON public.check_in_schedule(scheduled_date);
CREATE INDEX idx_alert_extern_id ON public.alert_escalations(extern_id);
CREATE INDEX idx_alert_resolved ON public.alert_escalations(resolved_at);

-- Insert sample automation rules
INSERT INTO public.automation_rules (rule_name, rule_type, trigger_condition, trigger_value, notification_template, recipients, is_active) VALUES
('Graduation Approaching', 'date_based', 'days_until_graduation', '{"days": 30}'::jsonb, 'Extern {{extern_name}} is graduating in 30 days. Review conversion readiness.', '["manager", "hr"]'::jsonb, true),
('Check-in Overdue', 'time_based', 'days_since_last_checkin', '{"days": 14}'::jsonb, 'Extern {{extern_name}} has not had a check-in for 14+ days. Schedule immediately.', '["manager"]'::jsonb, true),
('Hours Milestone Reached', 'threshold', 'hours_completed_percentage', '{"threshold": 75}'::jsonb, 'Extern {{extern_name}} has completed 75% of required hours. Consider conversion timeline.', '["manager", "hr"]'::jsonb, true),
('High Readiness Score', 'threshold', 'readiness_score', '{"threshold": 8.0}'::jsonb, 'Extern {{extern_name}} has achieved high readiness (≥8.0). Ready for job offer.', '["hr", "leadership"]'::jsonb, true),
('Preceptor Feedback Due', 'time_based', 'days_since_last_feedback', '{"days": 30}'::jsonb, 'Preceptor feedback for {{extern_name}} is due. Please submit evaluation.', '["preceptor"]'::jsonb, true),
('Inactivity Alert', 'time_based', 'days_since_last_activity', '{"days": 30}'::jsonb, 'ALERT: Extern {{extern_name}} has been inactive for 30+ days. Immediate review required.', '["manager", "education", "hr"]'::jsonb, true);