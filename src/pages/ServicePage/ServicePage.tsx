import PageContactBlock from "../../components/pageContact/PageContactBlock";
import { SITE } from "../../data/site";
import InfoPage from "../InfoPage/InfoPage";

function ServicePage() {
  return (
    <InfoPage
      theme="service"
      title="Сервис и обслуживание"
      description="Регламентное ТО, диагностика и ремонт сельхозтехники перед сезоном и после."
    >
      <p>
        Сервисный центр принимает тракторы, комбайны и навесное оборудование.
        Работаем по регламентам производителей и с оригинальными запчастями.
      </p>

      <PageContactBlock
        title="Контакты сервисного отдела"
        hours={SITE.hours.service}
        showEmail={false}
      />

      <h3>Услуги</h3>
      <ul>
        <li>Сезонное ТО и предпродажная подготовка</li>
        <li>Компьютерная диагностика и калибровка</li>
        <li>Ремонт двигателя, трансмиссии, гидравлики</li>
        <li>Выездная бригада для крупных хозяйств</li>
      </ul>
    </InfoPage>
  );
}

export default ServicePage;
