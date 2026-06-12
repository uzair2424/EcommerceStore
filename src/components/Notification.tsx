import { useApp } from '../store/AppContext';
import { CheckCircle, XCircle, Info, X } from 'lucide-react';

export default function Notification() {
  const { state, dispatch } = useApp();

  if (state.notifications.length === 0) return null;

  return (
    <div className="fixed top-20 right-4 z-[100] space-y-2 max-w-sm">
      {state.notifications.map(notif => (
        <div
          key={notif.id}
          className={`flex items-center gap-3 p-4 rounded-xl shadow-2xl border animate-slide-in ${
            notif.type === 'success' ? 'bg-green-50 border-green-200 text-green-800' :
            notif.type === 'error' ? 'bg-red-50 border-red-200 text-red-800' :
            'bg-blue-50 border-blue-200 text-blue-800'
          }`}
        >
          {notif.type === 'success' && <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />}
          {notif.type === 'error' && <XCircle className="w-5 h-5 text-red-500 flex-shrink-0" />}
          {notif.type === 'info' && <Info className="w-5 h-5 text-blue-500 flex-shrink-0" />}
          <p className="text-sm font-medium flex-1">{notif.message}</p>
          <button
            onClick={() => dispatch({ type: 'REMOVE_NOTIFICATION', payload: notif.id })}
            className="p-1 rounded-full hover:bg-black/10 transition flex-shrink-0"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
}
