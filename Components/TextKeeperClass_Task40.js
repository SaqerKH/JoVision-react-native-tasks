import React, { Component } from 'react';
import { View, Text, TextInput } from 'react-native';
import { connect } from 'react-redux';
import { saveText } from '../Store/savedTextSlice';
import { styles } from '../Styles/styles';

class TextKeeperClass extends Component {
  constructor(props) {
    super(props);
    this.state = { text: props.savedText };
  }

  componentDidMount() {
    console.log('TextKeeperClass mounted');
  }

  componentWillUnmount() {
    console.log('TextKeeperClass unmounted, saving:', this.state.text);
    this.props.saveText(this.state.text);
  }

  handleChange = (newText) => {
    this.setState({ text: newText });
  };

  render() {
    return (
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Component One (class)</Text>
        <TextInput
          style={styles.input}
          value={this.state.text}
          onChangeText={this.handleChange}
          placeholder="Type something..."
          placeholderTextColor="#ffffff66"
        />
      </View>
    );
  }
}

const mapStateToProps = (state) => ({
  savedText: state.savedText.value,
});

const mapDispatchToProps = {
  saveText,
};

export default connect(mapStateToProps, mapDispatchToProps)(TextKeeperClass);