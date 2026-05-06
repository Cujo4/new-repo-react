import { Component } from 'react';
import styles from './AnimalSlider.module.sass';
import defaultImg from './dogPhoto.jpg';


 class AnimalSlider extends Component {
    constructor(props) {
      super(props)
    
      this.state = {
        imgSrc: defaultImg,
        caption: 'This is some dog)',
      };

      this.id = null;
    }

    componentDidMount () {
        this.id = setInterval(() => {fetch('https://dog.ceo/api/breeds/image/random').then(responce => responce.json()).then(data => {this.setState({imgSrc: data.message});
          });
        },  2000);
      }

        componentWillUnmount () {
            clearInterval(this.id);
        };
    

  render() {
    const {imgSrc, caption} = this.state;

    return (
        <figure className={styles.sliderContainer}>
            <img src={imgSrc} alt="" />
            <figcaption>{caption}</figcaption>
        </figure>
    )
  }
}

export default AnimalSlider;