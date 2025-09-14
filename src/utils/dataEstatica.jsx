import { variables } from "../styles/variables";
import { AiOutlineHome, AiOutlineSetting } from "react-icons/ai";

export const DesplegableUser = [
    {
        text: "Mi perfil",
        icono: <v.iconoUser />,
        tipo: "miperfil",
    },
    {
        text: "Configuracion",
        icono: <v.iconoSettings />,
        tipo: "configuracion",
    },
    {
        text: "Cerrar sesión",
        icono: <v.iconoCerrarSesion />,
        tipo: "cerrarsesion",
    },
];

//data SIDEBAR
export const LinksArray = [
    {
        label: "Home",
        icon: <AiOutlineHome />,
        to: "/",
    },
    {
        label: "Kardex",
        icon: <v.iconocategorias />,
        to: "/kardex",
    },
    {
        label: "Reportes",
        icon: <v.iconoreportes />,
        to: "/reportes",
    },
];
export const SecondarylinksArray = [
    {
        label: "Configuración",
        icon: <AiOutlineSetting />,
        to: "/configurar",
    },
];
//temas
export const TemasData = [
    {
        icono: "⚪",
        descripcion: "light",
    },
    {
        icono: "⚫",
        descripcion: "dark",
    },
];

//data configuracion
export const DataModulosConfiguracion = [
    {
        title: "Productos",
        subtitle: "registra tus productos",
        icono: "https://cdn-icons-png.flaticon.com/512/3898/3898973.png",
        link: "/configurar/productos",
    },
    {
        title: "Personal",
        subtitle: "ten el control de tu personal",
        icono: "https://cdn-icons-png.flaticon.com/512/17851/17851505.png",
        link: "/configurar/usuarios",
    },

    {
        title: "Tu empresa",
        subtitle: "configura tus opciones básicas",
        icono: "https://cdn-icons-png.flaticon.com/512/15407/15407187.png",
        link: "/configurar/empresa",
    },
    {
        title: "Categoria de productos",
        subtitle: "asigna categorias a tus productos",
        icono: "https://cdn-icons-png.flaticon.com/512/7387/7387786.png",
        link: "/configurar/categorias",
    },
    {
        title: "Marca de productos",
        subtitle: "gestiona tus marcas",
        icono: "https://cdn-icons-png.flaticon.com/512/1253/1253360.png",
        link: "/configurar/marca",
    },
];
//tipo usuario
export const TipouserData = [
    {
        descripcion: "empleado",
        icono: "🪖",
    },
    {
        descripcion: "administrador",
        icono: "👑",
    },
];
//tipodoc
export const TipoDocData = [
    {
        descripcion: "Dni",
        icono: "🪖",
    },
    {
        descripcion: "Libreta electoral",
        icono: "👑",
    },
    {
        descripcion: "Otros",
        icono: "👑",
    },
];
