import {
  Image,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function SignUp() {
  return (
    <ScrollView
      className="bg-white"
      contentContainerStyle={{ flexGrow: 1 }}
      keyboardShouldPersistTaps="handled"
    >
      <View className="flex-1 justify-center px-6 py-12">
        <Image
          source={require("../../assets/images/brickly.png")}
          className="w-40 h-20 self-center mb-8"
          resizeMode="contain"
        />

        <Text className="text-3xl font-bold text-gray-900">Create Account</Text>

        <Text className="text-gray-500 mt-2 mb-8">
          Start finding your dream property today.
        </Text>

        <TextInput
          placeholder="First Name"
          className="border border-gray-300 rounded-xl px-4 py-4 mb-4"
        />

        <TextInput
          placeholder="Last Name"
          className="border border-gray-300 rounded-xl px-4 py-4 mb-4"
        />

        <TextInput
          placeholder="Email"
          keyboardType="email-address"
          className="border border-gray-300 rounded-xl px-4 py-4 mb-4"
        />

        <TextInput
          placeholder="Password"
          secureTextEntry
          className="border border-gray-300 rounded-xl px-4 py-4 mb-6"
        />

        <TouchableOpacity className="bg-blue-600 rounded-xl py-4">
          <Text className="text-center text-white font-semibold text-lg">
            Sign Up
          </Text>
        </TouchableOpacity>

        <View className="flex-row justify-center mt-8">
          <Text className="text-gray-500">Already have an account?</Text>

          <Text className="text-blue-600 font-semibold ml-2">Sign In</Text>
        </View>
      </View>
    </ScrollView>
  );
}
