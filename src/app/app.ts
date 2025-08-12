import { Component, signal, AfterViewInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';

declare var JitsiMeetExternalAPI: any;

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('demo-jitsi');

ngOnInit() {
  const domain = 'meet.jit.si';
  const options = {
    roomName: 'Princy',
    width: '100%',
    height: 600,
    parentNode: document.querySelector('#jitsi-container'),
    interfaceConfigOverwrite: {
      // Example: hide the filmstrip
      FILM_STRIP_ONLY: false,
      SHOW_JITSI_WATERMARK: false,
      // ...other customizations
    },
    configOverwrite: {
      // Example: start with audio muted
      startWithAudioMuted: true,
      // ...other customizations
    }
  };
  const api = new JitsiMeetExternalAPI(domain, options);

  // Example: Listen for events
  api.addEventListener('participantJoined', (event: any) => {
    console.log('A participant joined', event);
  });
}
}
