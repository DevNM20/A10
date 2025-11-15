import { StyleSheet, StatusBar } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingTop: StatusBar.currentHeight
  },
  listContainer: {
    flex: 1, 
    paddingHorizontal: 16,
  },
  card: {
    backgroundColor: "white",
    padding: 16, 
    borderRadius: 8,
    borderWidth: 1
  },
  titleText: {
    fontSize: 30,
    textAlign: "center"
  },
  bodyText: {
    fontSize: 24, 
    color: "#666666",
    padding: 16,
  },
  headerText: {
    fontSize: 24,
    textAlign: "center",
    marginTop: 12,
  },
  
  footerText: {
    fontSize: 24, 
    textAlign: "center",
    marginTop: 12
  },

  loadingContainer: {
    flex: 1,
    backgroundColor: "F5F5F5",
    paddingTop: StatusBar.currentHeight, 
    justifyContent: "center",
    alignItems: "center",
  },
  inputContainer: {
    backgroundColor: "white",
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    margin: 16
  },

  input: {
    height: 40, 
    borderColor: "gray",
    borderWidth: 1,
    marginBottom: 8,
    padding: 8,
    borderRadius: 8,
  },

  errorContainer: {
    backgroundColor: "FFC0CB",
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    margin: 16, 
    alignItems: "center",
  },

  errorText: {
    color: "D8000C",
    fontSize: 16,
    textAlign: "center",

  },
  
successContainer: {
  backgroundColor: "#D4EDDA",
  padding: 16,
  borderRadius: 8,
  borderWidth: 1,
  margin: 16,
  alignItems: "center",
},
successText: {
  color: "#155724",
  fontSize: 16,
  textAlign: "center",
},
  });
  