import Layout from "./layout/Layout";
import Contacts from "./component/Contacts";
import { ContactsProvider } from "./context/ContactsContext";

function App() {
  return (
    <ContactsProvider>
      <Layout>
        <Contacts />
      </Layout>
    </ContactsProvider>
  );
}

export default App;
