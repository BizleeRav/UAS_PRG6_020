import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import PeopleScreen from "./src/PeopleScreen";
import FormPeopleScreen from "./src/FormPeopleScreen";
import TrackerScreen from "./src/TrackerScreen";
import FormTrackerScreen from "./src/FormTrackerScreen";

const Stack = createNativeStackNavigator();

export default function App() {

  return (

      <NavigationContainer>

          <Stack.Navigator>

              <Stack.Screen
                  name="People"
                  component={PeopleScreen}
              />

              <Stack.Screen
                  name="FormPeople"
                  component={FormPeopleScreen}
              />

              <Stack.Screen
                  name="Tracker"
                  component={TrackerScreen}
              />

              <Stack.Screen
                  name="FormTracker"
                  component={FormTrackerScreen}
              />

          </Stack.Navigator>

      </NavigationContainer>

  );

}