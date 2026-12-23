import React from "react";
import { Constants } from "../../../../utils/Constants";
import { t } from "i18next";
import TextLink from "./preview/text-link";

const NS = { ns: ["translation", "common"] };

export namespace TextLinkProvider {
  interface LinkInformation {
    name: string;
    link: string;
    description?: string;
  }

  export enum Company {
    BREDEX_GMBH = `bredex-germany`,
    BREDEX_HU = `bredex-hungary`,
    INNOSTUDIO = `innostudio`,
    MIRROTRON = `mirrotron`,
    CG_HUNGARY = `cg-electric-systems-hungary`,
    GANZ_EEM = `ganz-eem`,
    SIEMENS = `siemens-energy`,
  }

  export enum Institut {
    CODECOOL = `codecool`,
    OBUDAI_UNIVERSITY = `obudai-university`,
    NCT_ACADEMY = `nct-academy`,
    BME = `bme`,
  }

  export enum City {
    BRAUNSCHWEIG = `braunschweig`,
    BUDAPEST = `budapest`,
    DUBNA = `dubna`,
    PEKING = 'peking',
    SYDNEY = 'sydney',
    SZEKESFEHERVAR = `szekesfehervar`,
  }

  export enum Website {
    MY_GITHUB = "https://github.com/mjoe92",
    GITHUB = "https://github.com",
    LINKEDIN = "https://www.linkedin.com",
    GMAIL = "https://mail.google.com",
    TYPESCRIPT = "https://www.typescriptlang.org/",
    ANGULAR = "https://angular.dev/",
    REACT = "https://react.dev/",
    PRIMENG = "https://primeng.org/",
    AG_GRID = "https://www.ag-grid.com/",
    SQL = "https://wikipedia.org/wiki/SQL",
    POSTGRE_SQL = "https://www.postgresql.org/",
    MY_SQL = "https://www.mysql.com/",
    ORACLE = "https://docs.oracle.com/en/database/oracle/oracle-database/18/sqlrf/Introduction-to-Oracle-SQL.html",
    MAVEN = "https://maven.apache.org/",
    GRADLE = "https://gradle.org/",
    APACHE_FOP = "https://xmlgraphics.apache.org/fop/",
    JAXB = "https://javaee.github.io/jaxb-v2/",
    JINX = "https://exceljava.com/",
    JAVA = "https://www.java.com/",
    FX = "https://openjfx.io/",
    SPRING = "https://spring.io/",
    HESSIAN = "http://hessian.caucho.com/",
    HIBERNATE = "https://hibernate.org/",
    JPA = "https://spring.io/projects/spring-data-jpa",
    LOMBOK = "https://projectlombok.org/",
    LOG4J = "https://logging.apache.org/log4j/2.x/index.html",
    SWAGGER = "https://swagger.io/",
    QUARTZ_SCHEDULER = "https://www.quartz-scheduler.org/",
    APACHE_POI = "https://poi.apache.org/",
    HTML = "https://developer.mozilla.org/docs/Web/HTML",
    CSS = "https://developer.mozilla.org/docs/Web/CSS",
    SASS = "https://sass-lang.com/documentation/modules/",
    SCSS = "https://sass-lang.com/documentation/syntax/",
    BOOTSTRAP = "https://getbootstrap.com/",
    JAVASCRIPT = "https://www.javascript.com/",
    JQUERY = "https://jquery.com/",
    JASMINE = "https://jasmine.github.io/",
    KARMA = "https://karma-runner.github.io/6.4/index.html",
    VBA = "https://learn.microsoft.com/office/vba/library-reference/concepts/getting-started-with-vba-in-office",
    XSLT = "https://developer.mozilla.org/docs/Web/XML/XSLT",
    XML = "https://developer.mozilla.org/docs/Web/XML/Guides/XML_introduction",
    XML_SCHEMA = "https://wikipedia.org/wiki/XML_Schema_(W3C)",
    APACHE_PDFBOX = "https://pdfbox.apache.org/",
    OCP_FULL = "https://www.redhat.com/technologies/cloud-computing/openshift/container-platform",
    AZURE = "https://azure.microsoft.com/",
    GITLAB = "https://www.gitlab.com/",
    VERCEL = "https://www.vercel.com/",
    RENDER = "https://www.render.com/",
    NEON = "https://www.neon.com/",
    RUST = "https://www.rust-lang.org/",
    BEVY = "https://bevy.org/",
    STARBURST = "https://www.starburst.io/",
    SPRING_BOOT = "https://spring.io/projects/spring-boot",
    SPRING_MODULITH = "https://spring.io/projects/spring-modulith",
    ORACLE_SQL = "https://www.oracle.com/database/",
    THYMELEAF = "https://www.thymeleaf.org/",
    DOCKER = "https://www.docker.com/",
    KUBERNETES = "https://kubernetes.io/",
    JFROG = "https://jfrog.com/artifactory/",
    BITBUCKET = "https://bitbucket.org/",
    BAMBOO = "https://www.atlassian.com/software/bamboo",
    JIRA = "https://www.atlassian.com/software/jira",
    CONFLUENCE = "https://www.atlassian.com/software/confluence"
  }

  export const load = (keys: (Company | Institut | City | Website)[], highlight?: boolean, link?: string): React.JSX.Element => {
    return <>
      { keys
      .map<React.ReactNode>(key => mapToLink(key, highlight, link))
      .reduce((prev, curr) => [prev, Constants.SPACE_MIDDLE_DOT_SPACE, curr])
      }
    </>;
  };

  /** Pages to capture for the hover preview, used by scripts/capture-snapshots.mjs */
  export const getPageLinks = (): string[] => Array.from(keyToLinks.keys())
  .filter(key => key !== Website.GMAIL)
  .map(key => createLinkInformation(key).link);

  function createLinkInformation(key: Company | Institut | City | Website): LinkInformation {
    const info: [string, string?] = keyToLinks.get(key)!;
    if (isEnum(City, key)) {
      return createCityLink(key, info[0]);
    }

    if (isEnum(Website, key)) {
      return createWebsiteLink(key, info);
    }

    return createInstitutCompanyLink(key, info);
  }

  function mapToLink(key: Company | Institut | City | Website, highlight?: boolean, link?: string): React.JSX.Element {
    const entry = createLinkInformation(key);

    let className = "active";
    if (highlight) {
      className += " highlight-text";
    }

    const infoLink = link || entry.link;
    return <TextLink key={ infoLink } link={ infoLink } name={ entry.name } className={ className }/>;
  }

  function isEnum<T extends object>(enumObject: T, value: unknown): value is T[keyof T] {
    return Object.values(enumObject).includes(value as T[keyof T]);
  }

  const keyToLinks = new Map<Company | Institut | City | Website, [string, string?]>([
    [Company.BREDEX_GMBH, [`https://www.bredex.de`]],
    [Company.BREDEX_HU, [`https://www.bredex.hu`]],
    [Company.INNOSTUDIO, [`https://innostudio.org`]],
    [Company.MIRROTRON, [`https://mirrotron.com`]],
    [Company.CG_HUNGARY, [`https://www.ganzelectric.com/`, "cg-from-2023"]],
    [Company.GANZ_EEM, [`https://ganz.info.hu`]],
    [Company.SIEMENS, [`https://www.siemens-energy.com`]],
    [Institut.CODECOOL, [`https://codecool.com`]],
    [Institut.OBUDAI_UNIVERSITY, [`https://uni-obuda.hu`]],
    [Institut.NCT_ACADEMY, [`https://nctakademia.hu`]],
    [Institut.BME, [`https://www.bme.hu`]],
    [City.BRAUNSCHWEIG, [`germany`]],
    [City.SZEKESFEHERVAR, [`hungary`]],
    [City.BUDAPEST, [`hungary`]],
    [City.DUBNA, [`russia`]],
    [City.PEKING, [`china`]],
    [City.SYDNEY, [`australia`]],
    [Website.TYPESCRIPT, [`typescript`]],
    [Website.ANGULAR, [`angular`]],
    [Website.REACT, [`react`]],
    [Website.PRIMENG, [`prime-ng`]],
    [Website.AG_GRID, [`ag-grid`]],
    [Website.SQL, [`sql`]],
    [Website.POSTGRE_SQL, [`postgresql`]],
    [Website.MY_SQL, [`mysql`]],
    [Website.ORACLE, [`oracle`]],
    [Website.MAVEN, [`maven`]],
    [Website.GRADLE, [`gradle`]],
    [Website.APACHE_FOP, [`apache-fop`]],
    [Website.JAXB, [`jaxb`]],
    [Website.JINX, [`jinx`]],
    [Website.JAVA, [`java`]],
    [Website.JAVASCRIPT, [`javascript`]],
    [Website.FX, [`fx`]],
    [Website.SPRING, [`spring`]],
    [Website.HESSIAN, [`hessian`]],
    [Website.HIBERNATE, [`hibernate`]],
    [Website.JPA, [`jpa`]],
    [Website.LOMBOK, [`lombok`]],
    [Website.LOG4J, [`log4j`]],
    [Website.SWAGGER, [`swagger`]],
    [Website.QUARTZ_SCHEDULER, [`quartz-scheduler`]],
    [Website.APACHE_POI, [`apache-poi`]],
    [Website.APACHE_PDFBOX, [`apache-pdfbox`]],
    [Website.HTML, [`html`]],
    [Website.CSS, [`css`]],
    [Website.SASS, [`sass`]],
    [Website.SCSS, [`scss`]],
    [Website.BOOTSTRAP, [`bootstrap`]],
    [Website.JQUERY, [`jquery`]],
    [Website.JASMINE, [`jasmine`]],
    [Website.KARMA, [`karma`]],
    [Website.VBA, [`vba`]],
    [Website.XML, [`xml`]],
    [Website.XSLT, [`xslt`]],
    [Website.XML_SCHEMA, [`xml-schema`]],
    [Website.GMAIL, [`djcsurgai@gmail.com`, '/']],
    [Website.MY_GITHUB, [`github-profile`]],
    [Website.GITLAB, [`gitlab`]],
    [Website.GITHUB, [`github`]],
    [Website.LINKEDIN, [`linkedin.com/csurgai`, `in/jozsef-csurgai`]],
    [Website.OCP_FULL, ['ocp-full']],
    [Website.AZURE, [`azure-cloud`]],
    [Website.VERCEL, [`vercel`]],
    [Website.RENDER, [`render`]],
    [Website.NEON, [`neon`]],
    [Website.RUST, [`rust`]],
    [Website.BEVY, [`bevy`]],
    [Website.STARBURST, [`starburst`]],
    [Website.SPRING_BOOT, [`spring-boot`]],
    [Website.SPRING_MODULITH, [`spring-modulith`]],
    [Website.ORACLE_SQL, [`oracle-sql`]],
    [Website.THYMELEAF, [`thymeleaf`]],
    [Website.DOCKER, [`docker`]],
    [Website.KUBERNETES, [`kubernetes`]],
    [Website.JFROG, [`jfrog`]],
    [Website.BITBUCKET, [`bitbucket`]],
    [Website.BAMBOO, [`bamboo`]],
    [Website.JIRA, [`atlassian-boards-jira`]],
    [Website.CONFLUENCE, [`confluence`]]
  ]);

  function createCityLink(city: City, countryKey: string): LinkInformation {
    return {
      name: `${ t(city, NS) } (${ t(countryKey, NS) })`,
      link: `https://www.google.com/maps/place/${ city }`
    };
  }

  function createWebsiteLink(website: Website, info: [string, string?]): LinkInformation {
    if (info.length > 1) {
      return {
        name: info[0],
        link: `${ website }/${ info[1] }`
      };
    }

    return {
      name: t(info[0], NS),
      link: website
    };
  }

  function createInstitutCompanyLink(
    key: Institut | Company,
    link: [string, string?]
  ): LinkInformation {
    let name = `${ t(key, NS) }`;
    if (link.length > 1) {
      name += ` (${ t(link[1], NS) })`;
    }

    return {
      name: `${ name }`,
      link: `${ link[0] }`
    };
  }
}
