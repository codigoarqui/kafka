import { kafkaconsumer } from "./infrastructure/kafka/kafkaConsumer"
import { KafkaProducer } from "./infrastructure/kafka/kafkaProducer"
import { CommentConsumer } from "./infrastructure/messaging/commentConsumer";
import { CommentPublisher } from "./infrastructure/messaging/commentPublisher";

// Funcion main para rabbitMQ
// async function main() {
//   console.log('Iniciando flujo con RabbitMQ...');

//   const consumer = new CommentConsumer();
//   await consumer.connect()
//   consumer.consume('comment_queue', (data) => {
//     console.log('Datos recibidos desde el consumer')
//     console.log(data)
//   })

//   const publisher = new CommentPublisher()
//   await publisher.connect()
//   console.log('Enviando datos a la cola')
//   await publisher.publish('comment_queue', { message: 'Buen video' })
//   await publisher.close()
// }

// Funcion main para kafka
async function main() {
  const consumer = new kafkaconsumer()
  consumer.consume('comment-group-v2', 'comment-topic', async(data) => {
    console.log('Datos recibidos', data)
  })

  const producer = new KafkaProducer()
  await producer.send('comment-topic', [{text: 'Segundo mensaje de prueba'}])
}

main()
