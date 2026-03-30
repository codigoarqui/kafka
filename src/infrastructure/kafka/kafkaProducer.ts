import { KafkaConfig } from "./kafkaConfig";

export class KafkaProducer {
    private kafkaConfig: KafkaConfig

    constructor(){
        this.kafkaConfig = new KafkaConfig()
    }

    public async send(topic: string, messages: any[]){
        const producer = this.kafkaConfig.getProducer()
        await producer.connect()
        await producer.send({topic: topic, messages: messages.map(m => ({value: JSON.stringify(m)}))})
        await producer.disconnect()
    }
}