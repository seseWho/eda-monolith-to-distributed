import { eventBus } from '../event-bus';
// AI: 
// Generame el codigo para emitir y escuchar un evento 'oder.created' 
// usando EventEmitter un proyecto Node.js modular

//Original monolitic modular code
eventBus.on('order.created', (event) => {
  console.log(`Processing payment for order ${event.orderId}...`);
});
