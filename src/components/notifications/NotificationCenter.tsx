import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { mockNotifications } from '@/data/mockNotifications';
import { 
  Bell, AlertTriangle, CheckCircle, Clock, TrendingUp, 
  FileText, Users, Calendar, X, ExternalLink 
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { formatDistanceToNow } from 'date-fns';

export const NotificationCenter = () => {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState<any[]>(mockNotifications);

  const unreadCount = notifications.filter(n => !n.is_read).length;
  const urgentCount = notifications.filter(n => n.priority === 'urgent' && !n.is_read).length;

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return 'border-red-60 bg-red-0';
      case 'high':
        return 'border-orange-60 bg-orange-0';
      case 'medium':
        return 'border-yellow-60 bg-yellow-0';
      default:
        return 'border-gray-20 bg-plain-0';
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return <AlertTriangle className="h-5 w-5 text-red-60" />;
      case 'high':
        return <AlertTriangle className="h-5 w-5 text-orange-60" />;
      case 'medium':
        return <Clock className="h-5 w-5 text-yellow-60" />;
      default:
        return <Bell className="h-5 w-5 text-blue-60" />;
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'conversion':
        return <TrendingUp className="h-4 w-4" />;
      case 'engagement':
        return <Users className="h-4 w-4" />;
      case 'feedback':
        return <FileText className="h-4 w-4" />;
      case 'milestone':
        return <CheckCircle className="h-4 w-4" />;
      case 'alert':
        return <AlertTriangle className="h-4 w-4" />;
      case 'placement':
        return <Calendar className="h-4 w-4" />;
      default:
        return <Bell className="h-4 w-4" />;
    }
  };

  const handleMarkAsRead = (id: string) => {
    setNotifications(prev =>
      prev.map(n => {
        if (n.id === id) {
          return { ...n, is_read: true as const, read_at: new Date().toISOString() };
        }
        return n;
      })
    );
  };

  const handleDismiss = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const handleNotificationClick = (notification: any) => {
    if (!notification.is_read) {
      handleMarkAsRead(notification.id);
    }
    if (notification.action_url) {
      navigate(notification.action_url);
    }
  };

  const filterNotifications = (filter: string) => {
    switch (filter) {
      case 'unread':
        return notifications.filter(n => !n.is_read);
      case 'urgent':
        return notifications.filter(n => n.priority === 'urgent' || n.priority === 'high');
      case 'action':
        return notifications.filter(n => n.action_required);
      default:
        return notifications;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-60">Unread</p>
                <p className="text-3xl font-bold text-plain-100 mt-1">{unreadCount}</p>
              </div>
              <div className="p-3 bg-blue-10 rounded-lg">
                <Bell className="h-6 w-6 text-blue-60" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-60">Urgent</p>
                <p className="text-3xl font-bold text-red-60 mt-1">{urgentCount}</p>
              </div>
              <div className="p-3 bg-red-10 rounded-lg">
                <AlertTriangle className="h-6 w-6 text-red-60" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-60">Action Required</p>
                <p className="text-3xl font-bold text-orange-60 mt-1">
                  {notifications.filter(n => n.action_required && !n.is_read).length}
                </p>
              </div>
              <div className="p-3 bg-orange-10 rounded-lg">
                <CheckCircle className="h-6 w-6 text-orange-60" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Notifications List */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-semibold text-plain-100">Notifications</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="all">All ({notifications.length})</TabsTrigger>
              <TabsTrigger value="unread">Unread ({unreadCount})</TabsTrigger>
              <TabsTrigger value="urgent">Urgent ({urgentCount})</TabsTrigger>
              <TabsTrigger value="action">
                Action Required ({notifications.filter(n => n.action_required).length})
              </TabsTrigger>
            </TabsList>

            {['all', 'unread', 'urgent', 'action'].map(filter => (
              <TabsContent key={filter} value={filter} className="space-y-3 mt-4">
                {filterNotifications(filter).length === 0 ? (
                  <div className="text-center py-12">
                    <Bell className="h-12 w-12 text-gray-40 mx-auto mb-4" />
                    <p className="text-gray-60">No notifications in this category</p>
                  </div>
                ) : (
                  filterNotifications(filter).map((notification) => (
                    <div
                      key={notification.id}
                      className={`p-4 border-l-4 rounded-lg cursor-pointer transition-all hover:shadow-md ${
                        getPriorityColor(notification.priority)
                      } ${notification.is_read ? 'opacity-60' : ''}`}
                      onClick={() => handleNotificationClick(notification)}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-start gap-3 flex-1">
                          <div className="p-2 bg-plain-0 rounded-lg shadow-sm">
                            {getPriorityIcon(notification.priority)}
                          </div>
                          
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h4 className="font-semibold text-plain-100">{notification.title}</h4>
                              {notification.action_required && (
                                <Badge variant="destructive" className="text-xs">
                                  Action Required
                                </Badge>
                              )}
                              {!notification.is_read && (
                                <span className="h-2 w-2 bg-blue-60 rounded-full" />
                              )}
                            </div>
                            
                            <p className="text-sm text-gray-80 mb-2">{notification.message}</p>
                            
                            <div className="flex items-center gap-4 text-xs text-gray-60">
                              <span className="flex items-center gap-1">
                                {getCategoryIcon(notification.category)}
                                {notification.category}
                              </span>
                              <span>
                                {formatDistanceToNow(new Date(notification.created_at), { addSuffix: true })}
                              </span>
                              {notification.externId && (
                                <span className="font-mono">{notification.externId}</span>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          {notification.action_url && (
                            <Button size="sm" variant="outline" className="gap-1">
                              View
                              <ExternalLink className="h-3 w-3" />
                            </Button>
                          )}
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDismiss(notification.id);
                            }}
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </TabsContent>
            ))}
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};
