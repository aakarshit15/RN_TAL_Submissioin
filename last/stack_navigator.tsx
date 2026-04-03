  <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!isAuthenticated ? (
          // If not logged in, show Auth Stack
          <Stack.Screen name="Auth" component={AuthNavigator} />
        ) : (
          // If logged in, show Main Tabs + Session Result
          <>
            <Stack.Screen name="Main" component={MainNavigator} />
            {/* SessionResult is placed here so it renders full-screen over the tabs */}
            <Stack.Screen 
              name="SessionResult" 
              component={SessionResultScreen} 
              options={{ presentation: 'modal' }} 
            />
          </>
        )}
      </Stack.Navigator>