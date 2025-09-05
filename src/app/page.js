"use client";
import styles from "./page.module.css";
import { useCallback, useState } from "react";
import List from "./List";

export default function Home() {

const [number, setNumber] = useState(1);
const [dark, setDark] = useState(false);

const getItems = useCallback(() => {
  return [number, number + 1, number + 2];
}, [number]);

const theme = {
  backgroundColor: dark ? '#333' : '#FFF',
  color: dark ? '#FFF' : '#333'
}

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div style={theme}>
        <input
        type="number"
        value={number}
        onChange={e => setNumber(parseInt(e.target.value))}
        />
        <button onClick={()=> setDark(prevDark => !prevDark)}>
          Toggle theme
        </button>
        <List
        getItems={getItems}
        >

        </List>
        </div>
      </main>
      <footer className={styles.footer}>
        {/* Footer template. */}
      </footer>
    </div>
  );
}
