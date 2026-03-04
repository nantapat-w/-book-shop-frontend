import './App.css';
import { useEffect, useState } from 'react';

function App() {
  const [book, setBook] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // ใช้ URL ของ Codespaces และต่อท้ายด้วย /books 
        const response = await fetch('https://fuzzy-eureka-4jw4xx55xwqpjrp6-5000.app.github.dev/books');

        if (!response.ok) {
          throw new Error(`HTTP Error! Status : ${response.status}`);
        }
        
        const result = await response.json();
        
        // Backend ส่งมาเป็น {"books": [ {ข้อมูล}, {ข้อมูล} ]} จึงต้องเข้าถึง .books
        setBook(result.books || []); 

      } catch (err) {
        console.log("Fetch Error:", err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const bookList = book.map((b) => (
    <div key={b.id} className="book-card">
      <div className="book-image-container">
        <img src={b.image_url} alt={b.title} className="book-image" />
      </div>
      <div className="book-info">
        <h3 className="book-title">{b.title}</h3>
        <p className="book-author">by {b.author}</p>
        <p className="book-price">${b.price}</p>
      </div>
    </div>
  ));

  return (
    <div className="App">
      <header className="bookshop-header">
        <div className="header-top">
          <div className="search-box">
            <input type="text" placeholder="Search books..." className="search-input" />
            <button className="search-btn">🔍</button>
          </div>
          <div className="header-title-section">
            <h1>📚 My Bookshop</h1>
            <p className="bookshop-subtitle">Discover amazing stories</p>
          </div>
          <div className="header-spacer"></div>
        </div>
        <nav className="categories-nav">
          <a href="#fiction" className="category-link">Fiction</a>
          <a href="#mystery" className="category-link">Mystery</a>
          <a href="#romance" className="category-link">Romance</a>
          <a href="#science" className="category-link">Science</a>
          <a href="#biography" className="category-link">Biography</a>
        </nav>
      </header>

      <main className="books-container">
        {loading ? (
          <div style={{ textAlign: 'center', padding: '50px' }}>
            <h2>กำลังโหลดข้อมูลหนังสือ...</h2>
          </div>
        ) : (
          <div className="books-grid">
            {bookList.length > 0 ? bookList : <p>ไม่พบข้อมูลหนังสือ</p>}
          </div>
        )}
      </main>

      <footer className="bookshop-footer">
        <p>&copy; 2024 My Bookshop. All rights reserved.</p>
        <p>Bringing stories to life, one book at a time.</p>
      </footer>
    </div>
  );
}

export default App;