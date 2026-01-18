import { StyleSheet, Text, View, ScrollView, TouchableOpacity, SafeAreaView, } from 'react-native'
import AuditCard from 'components/AuditCard'
import { cardData } from './home'


const Assesment = () => {
    return (
        <SafeAreaView className="flex-1">
            {/* Header */}
            <View className="flex-row justify-center items-center py-4 bg-white" style={{ elevation: 10 }}>
                <Text className="text-primary font-bold text-xl">Assessments</Text>
            </View>

            <ScrollView className="px-4">
                {/* Tabs */}
                <View className="flex-row space-x-2 mb-4 mt-4 gap-2">
                    <TouchableOpacity className="bg-primary rounded-full px-4 py-2" >
                        <Text className="text-white font-semibold">All(300)</Text>
                    </TouchableOpacity>
                    <TouchableOpacity className="bg-white border border-primary rounded-full px-4 py-2" >
                        <Text className="text-primary font-semibold">Processing(250)</Text>
                    </TouchableOpacity>
                    <TouchableOpacity className="bg-white border border-primary rounded-full px-4 py-2" >
                        <Text className="text-primary font-semibold">Completed(50)</Text>
                    </TouchableOpacity>
                </View>

                {/* Audit Cards */}
                {cardData.map((card, index) => (
                    <AuditCard card={card} key={index} />
                ))}
            </ScrollView>
        </SafeAreaView>
    )
}

export default Assesment

const styles = StyleSheet.create({

})