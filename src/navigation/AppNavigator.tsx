import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { NavigationContainer } from '@react-navigation/native'
import React from 'react'
import AdminScreen from '../screens/AdminScreen'
import HomeScreen from '../screens/HomeScreen'
import MyAppointmentsScreen from '../screens/MyAppointmentsScreen'
import ServicesScreen from '../screens/ServicesScreen'

const Tab = createBottomTabNavigator()

const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Services" component={ServicesScreen} />
        <Tab.Screen name="MyAppointments" component={MyAppointmentsScreen} options={{ title: 'My Appointments' }} />
        <Tab.Screen name="Admin" component={AdminScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  )
}

export default AppNavigator
