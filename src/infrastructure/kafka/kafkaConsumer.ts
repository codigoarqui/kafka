import { KafkaConfig } from "./kafkaConfig";

export class kafkaconsumer {
    private kafkaconfig: KafkaConfig

    constructor(){
        this.kafkaconfig = new KafkaConfig()
    }

    public async consume(groupId: string, topic: string, callback: (message: any) => Promise<void>){
        const consumer = this.kafkaconfig.getConsumer(groupId)
        await consumer.connect()
        await consumer.subscribe({topic: topic, fromBeginning: true})
        await consumer.run({eachMessage: async(payload) => {
            const message = payload.message.value.toString()
            if (message){
                await callback(JSON.parse(message))
            }
        }})
    }
}