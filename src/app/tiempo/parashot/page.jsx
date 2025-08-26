import Link from "next/link";
import Image from 'next/image'

import { Card } from '@/components/Card'
import { MediumLayout } from '@/components/MediumLayout'
export const parashotData = [
  { parasha: "Bereshit", hebreo: "בראשית", tema: "Creación del mundo, nuevos comienzos", trabajar: "Abrir la mente a nuevas posibilidades. Iniciar proyectos con intención.", link: "./parashot/bereshit", },
  { parasha: "Noaj", hebreo: "נח", tema: "Diluvio, renovación, resiliencia", trabajar: "Trabajar la resiliencia y la confianza ante el cambio.", link: "#", },
  { parasha: "Lej Lejá", hebreo: "לך לך", tema: "Llamado de Abraham, salir de la zona de confort", trabajar: "Atreverse a salir de la comodidad. Explorar nuevos caminos.", link: "#", },
  { parasha: "Vayerá", hebreo: "וירא", tema: "Hospitalidad, compasión, fe", trabajar: "Practicar la hospitalidad y la empatía. Abrirse a la fe.", link: "#", },
  { parasha: "Jayei Sará", hebreo: "חיי שרה", tema: "Vida, legado, relaciones", trabajar: "Honrar a los ancestros. Reflexionar sobre el legado y las relaciones.", link: "#", },
  { parasha: "Toldot", hebreo: "תולדות", tema: "Rivalidad, identidad, familia", trabajar: "Explorar la identidad personal. Trabajar la armonía familiar.", link: "#", },
  { parasha: "Vayetze", hebreo: "ויצא", tema: "Sueños, trabajo, perseverancia", trabajar: "Conectar con los sueños y metas. Cultivar la perseverancia.", link: "#", },
  { parasha: "Vayishlaj", hebreo: "וישלח", tema: "Reconciliación, valentía", trabajar: "Buscar la reconciliación y el perdón. Enfrentar desafíos con valentía.", link: "#", },
  { parasha: "Vayeshev", hebreo: "וישב", tema: "Celos, resiliencia, propósito", trabajar: "Observar los celos. Redescubrir el propósito en la adversidad.", link: "#", },
  { parasha: "Miketz", hebreo: "מקץ", tema: "Superación, liderazgo, visión", trabajar: "Trabajar el liderazgo personal y la visión a largo plazo.", link: "#", },
  { parasha: "Vayigash", hebreo: "ויגש", tema: "Reconciliación, vulnerabilidad", trabajar: "Practicar la vulnerabilidad y la apertura emocional.", link: "#", },
  { parasha: "Vayejí", hebreo: "ויחי", tema: "Bendición, cierre de ciclos", trabajar: "Cerrar ciclos con gratitud. Bendecir y agradecer lo vivido.", link: "#", },
  { parasha: "Shemot", hebreo: "שמות", tema: "Esclavitud, identidad, despertar", trabajar: "Reflexionar sobre las propias “esclavitudes”. Despertar interior.", link: "#", },
  { parasha: "Vaerá", hebreo: "וארא", tema: "Plagas, liberación, esperanza", trabajar: "Fortalecer la esperanza y la fe en la liberación personal.", link: "#", },
  { parasha: "Bo", hebreo: "בא", tema: "Decisión, acción, libertad", trabajar: "Tomar decisiones valientes. Dar pasos hacia la libertad.", link: "#", },
  { parasha: "Beshalaj", hebreo: "בשלח", tema: "Fe, confianza, gratitud", trabajar: "Practicar la confianza y la gratitud en el proceso.", link: "#", },
  { parasha: "Itró", hebreo: "יתרו", tema: "Sabiduría, escucha, límites", trabajar: "Escuchar con atención. Aprender de la sabiduría de otros.", link: "#", },
  { parasha: "Mishpatim", hebreo: "משפטים", tema: "Justicia, ética, responsabilidad", trabajar: "Ser justo y ético. Asumir responsabilidades.", link: "#", },
  { parasha: "Terumá", hebreo: "תרומה", tema: "Generosidad, construcción", trabajar: "Practicar la generosidad y construir espacios de pertenencia.", link: "#", },
  { parasha: "Tetzavé", hebreo: "תצוה", tema: "Servicio, luz interior", trabajar: "Servir con dedicación. Encender la propia luz interior.", link: "#", },
  { parasha: "Ki Tisá", hebreo: "כי תשא", tema: "Errores, perdón, renovación", trabajar: "Reconocer errores y buscar el perdón. Renovar compromisos.", link: "#", },
  { parasha: "Vayakel", hebreo: "ויקהל", tema: "Comunidad, colaboración", trabajar: "Fortalecer el trabajo en equipo y la colaboración comunitaria.", link: "#", },
  { parasha: "Pekudei", hebreo: "פקודי", tema: "Orden, balance, cierre", trabajar: "Ordenar y balancear áreas de la vida. Cerrar pendientes.", link: "#", },
  { parasha: "Vayikrá", hebreo: "ויקרא", tema: "Llamado, propósito, pureza", trabajar: "Escuchar el llamado interior. Buscar pureza de intención.", link: "#", },
  { parasha: "Tzav", hebreo: "צו", tema: "Constancia, disciplina", trabajar: "Trabajar la constancia y la disciplina en los hábitos.", link: "#", },
  { parasha: "Sheminí", hebreo: "שמיני", tema: "Renovación, límites saludables", trabajar: "Renovar rutinas. Poner límites saludables.", link: "#", },
  { parasha: "Tazria", hebreo: "תזריע", tema: "Crecimiento, cuidado, salud", trabajar: "Cuidar la salud física y emocional. Fomentar el crecimiento personal.", link: "#", },
  { parasha: "Metzorá", hebreo: "מצורע", tema: "Palabra, comunicación", trabajar: "Cuidar la palabra y la comunicación. Sanar relaciones.", link: "#", },
  { parasha: "Ajarei Mot", hebreo: "אחרי מות", tema: "Reflexión, retorno, sentido", trabajar: "Reflexionar sobre el sentido de la vida. Retornar a lo esencial.", link: "#", },
  { parasha: "Kedoshim", hebreo: "קדושים", tema: "Santidad, valores, ética", trabajar: "Elevar las acciones cotidianas. Vivir con valores y ética.", link: "#", },
  { parasha: "Emor", hebreo: "אמור", tema: "Palabra, festividades, tiempo", trabajar: "Honrar el tiempo y las festividades. Cuidar la palabra.", link: "#", },
  { parasha: "Behar", hebreo: "בהר", tema: "Libertad, desapego, confianza", trabajar: "Trabajar el desapego y la confianza en los ciclos de la vida.", link: "#", },
  { parasha: "Bejukotai", hebreo: "בחקותי", tema: "Compromiso, consecuencias", trabajar: "Reflexionar sobre las consecuencias de las acciones. Reafirmar compromisos.", link: "#", },
  { parasha: "Bamidbar", hebreo: "במדבר", tema: "Transición, preparación, humildad", trabajar: "Prepararse para nuevos retos. Practicar la humildad.", link: "#", },
  { parasha: "Nasó", hebreo: "נשא", tema: "Responsabilidad, bendición", trabajar: "Asumir responsabilidades. Bendecir a otros.", link: "#", },
  { parasha: "Behaalotjá", hebreo: "בהעלותך", tema: "Liderazgo, luz, inspiración", trabajar: "Inspirar a otros. Encender la luz propia y colectiva.", link: "#", },
  { parasha: "Shelaj Lejá", hebreo: "שלח לך", tema: "Confianza, superar miedos", trabajar: "Superar miedos y confiar en la propia visión.", link: "#", },
  { parasha: "Koraj", hebreo: "קרח", tema: "Humildad, manejo de conflictos", trabajar: "Practicar la humildad y el diálogo en los conflictos.", link: "#", },
  { parasha: "Jukat", hebreo: "חקת", tema: "Fe, resiliencia, misterio", trabajar: "Aceptar el misterio y la incertidumbre. Fortalecer la resiliencia.", link: "#", },
  { parasha: "Balak", hebreo: "בלק", tema: "Perspectiva, bendición, palabras", trabajar: "Cambiar la perspectiva. Usar las palabras para bendecir.", link: "#", },
  { parasha: "Pinjás", hebreo: "פנחס", tema: "Pasión, justicia, equilibrio", trabajar: "Buscar el equilibrio entre pasión y justicia.", link: "#", },
  { parasha: "Matot", hebreo: "מטות", tema: "Compromiso, palabra, responsabilidad", trabajar: "Cumplir compromisos y cuidar la palabra dada.", link: "#", },
  { parasha: "Masei", hebreo: "מסעי", tema: "Viaje, balance, aprendizaje", trabajar: "Reflexionar sobre el viaje personal. Aprender de la experiencia.", link: "#", },
  { parasha: "Devarim", hebreo: "דברים", tema: "Repaso, enseñanza, memoria", trabajar: "Repasar aprendizajes. Transmitir enseñanzas.", link: "#", },
  { parasha: "Vaetjanán", hebreo: "ואתחנן", tema: "Oración, perseverancia, fe", trabajar: "Perseverar en la oración y en la búsqueda espiritual.", link: "#", },
  { parasha: "Ekev", hebreo: "עקב", tema: "Gratitud, humildad, recompensa", trabajar: "Practicar la gratitud y la humildad.", link: "#", },
  { parasha: "Reé", hebreo: "ראה", tema: "Elección, visión, generosidad", trabajar: "Elegir conscientemente. Practicar la generosidad.", link: "#", },
  { parasha: "Shoftim", hebreo: "שופטים", tema: "Justicia, liderazgo, orden", trabajar: "Promover la justicia y el orden en la vida diaria.", link: "#", },
  { parasha: "Ki Tetze", hebreo: "כי תצא", tema: "Responsabilidad, ética, relaciones", trabajar: "Ser responsable y ético en las relaciones.", link: "#", },
  { parasha: "Ki Tavó", hebreo: "כי תבוא", tema: "Gratitud, compromiso, bendición", trabajar: "Practicar la gratitud y renovar el compromiso.", link: "#", },
  { parasha: "Nitzavim", hebreo: "נצבים", tema: "Unidad, elección, propósito", trabajar: "Reafirmar el propósito y la unidad.", link: "#", },
  { parasha: "Vayelej", hebreo: "וילך", tema: "Transición, liderazgo, legado", trabajar: "Reflexionar sobre el legado y la transición.", link: "#", },
  { parasha: "Haazinu", hebreo: "האזינו", tema: "Escucha, poesía, reflexión", trabajar: "Escuchar profundamente. Reflexionar a través de la poesía y la música.", link: "#", },
  { parasha: "Vezot Habrajá", hebreo: "וזאת הברכה", tema: "Bendición, cierre, gratitud", trabajar: "Cerrar ciclos con gratitud y bendición.", link: "#", },

];

export default function ParashotTable() {
  return (
    <MediumLayout
      title="Las Parashot Semanales"
      intro="El calendario nos invita a trabajar distintas dimensiones de nuestro ser. "
      descripcion="Las parashot son las 54 secciones en las que se divide la Torá. Cada semana, se lee públicamente una de estas porciones, siguiendo un ciclo anual que comienza después de la festividad de Sucot y concluye en Simjat Torá. Esta tradición permite recorrer y reflexionar sobre toda la Torá a lo largo del año, conectando a las personas con las enseñanzas y valores fundamentales"
    >
   <div className="max-w-2xl">
        <Image
          src="/png/parasha.png"
          alt="Las parashot semanales"
          width={400}
          height={700}
          className="aspect-video mb-6 rounded-2xl bg-gray-100 object-cover sm:aspect-3/2 lg:aspect-3/2"
        />
        <p className="text-base text-zinc-600 dark:text-zinc-400">
          Trabajar con la energía de la parashá semanal significa aprovechar el mensaje y las lecciones específicas que esa porción ofrece. Cada parashá contiene historias, leyes y enseñanzas que invitan a la introspección, el crecimiento personal y la transformación espiritual. Al enfocar la semana en el estudio y la aplicación de estos temas, se crea un espacio para la reflexión consciente y la conexión con la sabiduría ancestral, adaptándola a los desafíos y oportunidades actuales.
        </p>
        <p className="text-base text-zinc-600 dark:text-zinc-400 mt-6">
          La importancia de este trabajo radica en que las parashot marcan tiempos sagrados de dedicación intelectual y espiritual, diferenciando la rutina diaria de momentos de aprendizaje y elevación. Al alinear nuestras acciones y pensamientos con la energía de la parashá, no solo honramos la tradición, sino que también potenciamos nuestro desarrollo personal y comunitario, transformando la semana en una oportunidad de renovación y sentido          </p>
        <Card className="md:col-span-3">
          <Card.Link href='/herramientas/metodologia/bitacora'></Card.Link>
          <Card.Cta>Revisa cómo llevar una bitácora semanal</Card.Cta>
        </Card>
        <div className="overflow-x-auto mt-8">
          <table className="min-w-full bg-white border border-gray-200 dark:border-gray-800">
            <thead className="bg-gray-200 dark:gray-800  dark:border-gray-800  ">
              <tr>
                <th className="py-2 px-4 border-b border-gray-200 dark:bg-gray-800 dark:border-gray-800 text-left">Parashá</th>
                <th className="py-2 px-4 border-b border-gray-200 dark:bg-gray-800 dark:border-gray-800 text-left">Nombre Hebreo</th>
                <th className="py-2 px-4 border-b border-gray-200 dark:bg-gray-800 dark:border-gray-800 text-left">Tema Central</th>
                <th className="py-2 px-4 border-b border-gray-200 dark:bg-gray-800 dark:border-gray-800 text-left">¿Qué trabajar esta semana?</th>
              </tr>
            </thead>
            <tbody>
              {parashotData.map((row, idx) => (
                <tr key={row.parasha} className={idx % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                  <td className="py-2 px-4 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-800">
                    <Link className="text-base dark:bg-gray-800 font-semibold tracking-tight text-blue-800 dark:text-blue-300 dark:border-gray-800" href={row.link}>{row.parasha}</Link>
                  </td>
                  <td className="py-2 px-4 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-800">{row.hebreo}</td>
                  <td className="py-2 px-4 border-b dark:bg-gray-800 border-gray-200 dark:border-gray-800">{row.tema}</td>
                  <td className="py-2 px-4 border-b dark:bg-gray-800 border-gray-200 dark:border-gray-800">{row.trabajar}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </MediumLayout >
  );
}
