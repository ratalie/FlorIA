import PushNotification from 'react-native-push-notification';
import {Platform} from 'react-native';

class NotificationService {
  constructor() {
    this.configure();
  }

  configure() {
    PushNotification.configure({
      onNotification: function(notification) {
        console.log('Notificación recibida:', notification);
      },
      requestPermissions: Platform.OS === 'ios',
    });

    PushNotification.createChannel(
      {
        channelId: 'hpv-recordatorios',
        channelName: 'Recordatorios HPV',
        channelDescription: 'Notificaciones para recordatorios de vacunación HPV',
        soundName: 'default',
        importance: 4,
        vibrate: true,
      },
      (created) => console.log(`Canal creado: ${created}`)
    );
  }

  programarRecordatorio(recordatorio) {
    const fechaNotificacion = new Date(`${recordatorio.fecha}T${recordatorio.hora || '09:00'}`);
    
    // Notificación 1 día antes
    const fechaAnterior = new Date(fechaNotificacion);
    fechaAnterior.setDate(fechaAnterior.getDate() - 1);
    
    PushNotification.localNotificationSchedule({
      channelId: 'hpv-recordatorios',
      title: 'Recordatorio: Cita HPV mañana',
      message: `No olvides tu cita: ${recordatorio.titulo}`,
      date: fechaAnterior,
      allowWhileIdle: true,
    });

    // Notificación el día de la cita
    PushNotification.localNotificationSchedule({
      channelId: 'hpv-recordatorios',
      title: 'Cita de Vacunación HPV Hoy',
      message: recordatorio.titulo,
      date: fechaNotificacion,
      allowWhileIdle: true,
    });
  }

  cancelarNotificacion(id) {
    PushNotification.cancelLocalNotifications({id: id.toString()});
  }
}

export default new NotificationService();