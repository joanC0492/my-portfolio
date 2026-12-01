# Título

My Chef Steph: adaptación de gift cards y definición de flujos con Mailchimp

## Resumen para tarjeta

Adapté el flujo de gift cards en WooCommerce y participé en la definición de una estructura de etiquetado en Mailchimp basada en formularios, compras e intereses del cliente.

## Contexto

My Chef Steph es un sitio WordPress con WooCommerce para una marca gastronómica que ofrece comidas semanales, catering, clases de cocina, cenas especiales, gift cards y donaciones.

## Problema

El proyecto requería reorganizar varias funcionalidades comerciales dentro de WordPress y WooCommerce.

Los principales puntos fueron:

- Sustituir el sistema de gift cards basado en YITH por WooCommerce Gift Cards.
- Configurar montos personalizados y valores predefinidos.
- Gestionar campos adicionales como destinatario, correo, mensaje y organización benéfica.
- Aplicar validaciones, precio dinámico y cantidad fija.
- Definir cómo relacionar formularios de Gravity Forms con tags de Mailchimp.
- Identificar qué tags podían automatizarse mediante compras o selecciones del formulario.
- Documentar los casos donde todavía no existía un trigger automático claro.

## Mi participación

Participé en el análisis, desarrollo y adaptación de funcionalidades dentro de WordPress y WooCommerce. Implementé lógica PHP personalizada para las gift cards y colaboré en la definición de los flujos de formularios, compras y etiquetado en Mailchimp.

## Solución

Se implementó una adaptación personalizada sobre WooCommerce Gift Cards, incorporando lógica PHP para mostrar, validar y guardar los campos adicionales necesarios.

También se configuraron:

- Montos personalizados y valores predefinidos.
- Precio dinámico.
- Cantidad fija.
- Una plantilla específica para la página de gift cards.

Para Mailchimp, se propuso reutilizar un formulario general con el campo **Area of Interest** y asociar cada opción con el tag correspondiente.

Además, se plantearon automatizaciones mediante eventos de WooCommerce para determinados escenarios y se documentaron los casos que requerían confirmación del cliente antes de implementarse.

## Tecnologías

WordPress, WooCommerce, PHP, JavaScript, Gravity Forms, Mailchimp, WooCommerce Gift Cards, HTML, CSS y Git.

## Resultado

El flujo de gift cards quedó adaptado al sistema de WooCommerce Gift Cards. También se definió una estructura clara para relacionar formularios, compras y tags de Mailchimp, dejando identificados los puntos que todavía requerían confirmación antes de su automatización.

## URL pública

https://mychefsteph-bqha9.projectbeta.co.uk/

## Slug

my-chef-steph-gift-cards-mailchimp

## Texto alternativo

Página de gift cards de My Chef Steph en WordPress y WooCommerce

## Estado

Contenido editorial aprobado previamente; las imágenes públicas ya existen y están conectadas en `portfolio.data.ts`.
