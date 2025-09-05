import {Button, SafeAreaView, StyleSheet, Text} from "react-native";
import {useState} from "react";
import {Person} from "./types/person";

const App = () => {
  //State
  const [person, setPerson] = useState <Person>({
    name: "Gustavo da Silva Reis",
    age: 22,
    height: 177,
    weight: 84, //peso opcional
  });
  //Fim State
  const changeName = (newName: string) => {
    setPerson((prevPerson) => {
      return {...prevPerson, name: newName}
    });
  }
  const changeIdade = (newAge: number) =>{
    setPerson((prevPerson) => {
      return {...prevPerson, age: newAge}
    });
  }
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>APP MUDA NOME</Text>
      <Text style={styles.item}>Nome: {person.name}</Text>
      <Text style={styles.item}>Idade: {person.age} anos</Text> 
      <Text style={styles.item}>Nome: {person.height} cm</Text>
      {person.weight && <Text style={styles.item}>Peso: {person.weight} kg</Text>}
      <Button title="Mudar nome para Gustavão" onPress={()=> changeName('Gustavão')}/>
      <Button title="Mudar nome para Tavinho" onPress={()=> changeName('Tavinho')}/>
      <Button title="Mudar idade para 99" onPress={()=> changeIdade(99)}/>
      <Button title="Mudar idade para 99" onPress={()=> changeIdade(22)}/>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  title: {
    fontSize: 24,
    color: "green",
    backgroundColor: "#3333",
    textAlign: "center",
    marginTop: 20
  },
  item: {
    fontSize: 17,
  }
});

export default App;