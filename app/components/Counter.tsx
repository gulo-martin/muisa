"use client"

import { animate, useInView } from 'framer-motion';
import React, { useEffect, useRef, useState } from 'react'

interface CounterProps {
    targetValue: number;
    duration: number;
}

function Counter({targetValue , duration } : CounterProps) {
    const [count, setCount] = useState(0);
    const ref = useRef(null);

    const IsInView = useInView(ref, { once: true , margin: "-100px"});

    useEffect(() => {
        const controls = animate(0, targetValue, {
            duration: duration,
            ease: "easeInOut",
            onUpdate: (value) => {
                setCount(Math.floor(value));
            }
        });

      return () => {
        controls.stop()
      }
    }, [IsInView, targetValue, duration])
    
  return (
    <span ref={ref}>{count}</span>
  )
}

export default Counter