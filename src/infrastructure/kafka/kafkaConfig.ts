import { Consumer, Kafka, Producer } from "kafkajs";

export class KafkaConfig {
    private kafka: Kafka

    constructor(){
        this.kafka = new Kafka({
            clientId: 'comment-service',
            brokers: ['localhost:9092']
        })
    }

    public getProducer(): Producer {
        return this.kafka.producer()
    }

    public getConsumer(groupId: string): Consumer {
        return this.kafka.consumer({groupId: groupId})
    }
}