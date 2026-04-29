import React, { Component } from 'react';
import { View, FlatList } from 'react-native';
import Product from './Product';
import productsData from './products.json';

export default class ProductScreen extends Component {
  constructor() {
    super();
    this.state = {
      products: []
    };
  }

  componentDidMount() {
    this.setState({
      products: productsData
    });
  }

  render() {
    return (
      <View>
        <FlatList
          data={this.state.products}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <Product
              name={item.name}
              price={item.price}
              image={item.image}
              description={item.description}
            />
          )}
        />
      </View>
    );
  }
}