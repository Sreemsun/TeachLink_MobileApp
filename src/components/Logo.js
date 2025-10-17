import React from 'react';
import { View } from 'react-native';
import Svg, { Circle, Path, Line, G, Polygon, Rect, Text as SvgText } from 'react-native-svg';

const Logo = ({ size = 100 }) => {
  const scale = size / 200; // Original logo is 200x200
  
  return (
    <View style={{ width: size, height: size }}>
      <Svg width={size} height={size} viewBox="0 0 200 200">
        {/* Background Circle */}
        <Circle cx="100" cy="100" r="95" fill="#8B1538"/>
        
        {/* Book Shape */}
        <Path d="M60 70 L60 140 L100 130 L140 140 L140 70 L100 80 Z" fill="white" opacity="0.9"/>
        <Line x1="100" y1="80" x2="100" y2="130" stroke="#8B1538" strokeWidth="2"/>
        
        {/* Link Chain Icon */}
        <G transform="translate(85, 95)">
          {/* Left Link */}
          <Path d="M5 10 Q0 10 0 15 Q0 20 5 20 L10 20" stroke="white" strokeWidth="4" fill="none" strokeLinecap="round"/>
          {/* Right Link */}
          <Path d="M20 10 Q25 10 25 15 Q25 20 20 20 L15 20" stroke="white" strokeWidth="4" fill="none" strokeLinecap="round"/>
          {/* Center Connection */}
          <Line x1="10" y1="15" x2="15" y2="15" stroke="white" strokeWidth="4" strokeLinecap="round"/>
        </G>
        
        {/* Graduation Cap */}
        <G transform="translate(100, 55)">
          <Polygon points="0,-15 -20,-8 0,-1 20,-8" fill="#FCD34D"/>
          <Rect x="-2" y="-1" width="4" height="12" fill="#FCD34D"/>
          <Circle cx="0" cy="11" r="3" fill="#FCD34D"/>
          <Line x1="0" y1="11" x2="8" y2="6" stroke="#FCD34D" strokeWidth="1.5"/>
        </G>
        
        {/* Bottom Text */}
        <SvgText
          x="100"
          y="170"
          fontFamily="Arial, sans-serif"
          fontSize="20"
          fontWeight="bold"
          fill="white"
          textAnchor="middle"
        >
          TeachLink
        </SvgText>
      </Svg>
    </View>
  );
};

export default Logo;
