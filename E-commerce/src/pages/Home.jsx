import axios from 'axios';
import React, { useEffect, useState } from "react";
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom';

import b1 from '../images/image1.jpg';
import b2 from '../images/image2.jpg';
import b3 from '../images/image3.jpg';

import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import Carousel from 'react-bootstrap/Carousel';

const Home = () => {
  const [mydata, setMydata] = useState([]);
  const dispatch=useDispatch();
  const navigate=useNavigate();

  const loadData=()=>{
      let api="http://localhost:4000/product";
      axios.get(api).then((res)=>{
          setMydata(res.data)
          console.log(mydata)
      })
  }
  useEffect(()=>{
      loadData()
  },[])

  const ans = mydata.map((key) => {
    return (
      <>
        <Card style={{ width: "22rem",margin:"10px" }}>
          <Card.Img
            variant="top"
            src={key.images}
            style={{ cursor: "pointer" }}
            height="250"
            onClick={()=>{navigate(`/showproduct/${key.id}`)}}
          />
          <Card.Body>
            <Card.Title>{key.brand_name}</Card.Title>
            <Card.Text>
              <h5>{key.name}</h5>
              {key.description}
              <h5>Product for: {key.category}</h5>
              <h4 style={{ color: "red" }}>Price: {key.price}</h4>
            </Card.Text>
            <Button variant="primary"
            onClick={()=>{
              dispatch(addToCart({
                id:key.id,
                brand_name:key.brand_name,
                name:key.name,
                desc:key.description,
                cate:key.category,
                price:key.price,
                images:key.images,
                qnty:1,
              }))
            }}
            
            >Add to Cart</Button>
          </Card.Body>
        </Card>
      </>
    );
  });
  return (
    <>
    <Carousel>
      <Carousel.Item>
        <img src={b1} width="100%" alt=""height="200" />
        <Carousel.Caption>
          <h3>First slide label</h3>
          <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img src={b2} height="200" width="100%" alt="" />
        <Carousel.Caption>
          <h3>Second slide label</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img src={b3} height="200" width="100%" alt="" />
        <Carousel.Caption>
          <h3>Third slide label</h3>
          <p>
            Praesent commodo cursus magna, vel scelerisque nisl consectetur.
          </p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
    <h1 style={{color:"rgb(53,149,245)"}}>Our Premium Product</h1>
      <div id='productData'>{ans}</div>
    </>
  );
};

export default Home;
