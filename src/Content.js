import "./index.css";
import  ItemList  from './ItemList'


const Content = ({ lists, handleCheck, handleDelete }) => {
  return (
    <main>
      {lists.length ? (
         < ItemList  
         lists={lists}
         handleCheck={handleCheck}
         handleDelete={handleDelete}
         />
      ) : (
        <p>You have no list.</p>
      )}
    </main>
  );
};

export default Content;
