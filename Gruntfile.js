const sass = require("sass");

module.exports = function (grunt) {
  var megamenu_icons = grunt.file.expand(
    { filter: "isFile", cwd: "src/img/megamenu" },
    ["*"]
  );
  var megamenu_icons_list = "dist/assets/json/megamenu.json";
  grunt.file.write(
    megamenu_icons_list,
    JSON.stringify(megamenu_icons, null, 2)
  );

  grunt.initConfig({
    pkg: grunt.file.readJSON("package.json"),

    import: {
      dist: {
        src: "src/js/main.js",
        dest: "stage/main.js",
        tasks: ["uglify:dist"],
      },
    },

    uglify: {
      options: {
        compress: {
          global_defs: {
            DEBUG: false,
          },
          dead_code: true,
        },
        output: {
          comments: false,
        },
        report: "gzip",
        banner:
          '/*! <%= pkg.name %> - <%= grunt.template.today("yyyy-mm-dd hh:MM:ss") %> */',
      },
      dist: {
        files: {
          "dist/lebusmagique.min.js": ["stage/main.js"],
          "dist/lebusmagique.achievementsdaily.min.js": [
            "src/js/achievementsdaily.tips.js",
            "src/js/achievementsdaily.js",
          ],
          "dist/lebusmagique.timersworldboss.min.js":
            "src/js/timersworldboss.js",
          "dist/lebusmagique.timersworldboss.en.min.js":
            "src/js/timersworldboss.en.js",
          "dist/lebusmagique.guild-upgrades.min.js": "src/js/guild-upgrades.js",
          "dist/lebusmagique.sab.min.js": "src/js/sab.js",
          "dist/lebusmagique.guild-decorations.min.js":
            "src/js/guild-decorations.js",
          "dist/lebusmagique.farm-cles.min.js": "src/js/farm-cles.js",
          "dist/lebusmagique.inventory-mk.min.js": "src/js/inventory-mk.js",
          "dist/lebusmagique.titles.min.js": [
            "src/js/titles.data.js",
            "src/js/titles.js",
          ],
          "dist/lebusmagique.mounts.min.js": "src/js/mounts.js",
          "dist/assets/js/jquery.titlesequence.min.js":
            "src/js/jquery.titlesequence.js",
        },
      },
    },

    sass: {
      options: {
        style: "compressed",
        implementation: sass,
        sourceMap: true,
      },
      dist: {
        files: {
          "dist/lebusmagique.min.css": "src/sass/main.scss",
          "dist/lebusmagique.theme-pof.min.css": "src/sass/theme-pof.scss",
          "dist/lebusmagique.theme-halloween.min.css":
            "src/sass/theme-halloween.scss",
          "dist/lebusmagique.theme-hivernel.min.css":
            "src/sass/theme-hivernel.scss",
          "dist/lebusmagique.theme-sab.min.css": "src/sass/theme-sab.scss",
          "dist/lebusmagique.theme-givre.min.css": "src/sass/theme-givre.scss",
          "dist/lebusmagique.theme-eod.min.css": "src/sass/theme-eod.scss",
          "dist/lebusmagique.theme-soto.min.css": "src/sass/theme-soto.scss",
          "dist/lebusmagique.theme-soto2.min.css": "src/sass/theme-soto2.scss",
          "dist/lebusmagique.theme-jw.min.css": "src/sass/theme-jw.scss",
          "dist/lebusmagique.theme-paques.min.css":
            "src/sass/theme-paques.scss",
          "dist/lebusmagique.achievementsdaily.min.css":
            "src/sass/achievementsdaily.scss",
          "dist/lebusmagique.timersworldboss.min.css":
            "src/sass/timersworldboss.scss",
          "dist/lebusmagique.theme-1avril.min.css":
            "src/sass/theme-1avril.scss",
          "dist/lebusmagique.guild-decorations.min.css":
            "src/sass/guild-decorations.scss",
          "dist/lebusmagique.farm-cles.min.css": "src/sass/farm-cles.scss",
          "dist/lebusmagique.documentation.min.css":
            "src/sass/documentation.scss",
          "dist/assets/css/jquery.titlesequence.min.css":
            "src/sass/jquery.titlesequence.scss",
          "dist/lebusmagique.megamenu.min.css": "src/sass/megamenu.scss",
        },
      },
    },

    watch: {
      css: {
        files: "src/sass/*",
        tasks: ["sass"],
        options: {
          livereload: true,
        },
      },
      scripts: {
        files: "stage/*.js",
        tasks: ["uglify:dist"],
      },
      import: {
        files: "src/js/*",
        tasks: ["import:dist"],
      },
      doc: {
        files: "documentation/*.html",
        tasks: ["copy"],
      },
    },

    copy: {
      main: {
        files: [
          // includes files within path
          { expand: true, src: ["documentation/*"], dest: "dist/" },
          {
            expand: true,
            cwd: "src",
            src: [
              "img/guilds/decorations/no-icon.png",
              "img/guilds/decorations/thumbs/*",
            ],
            dest: "dist/assets/",
          },
          {
            expand: true,
            cwd: "src",
            src: ["json/*", "json/*"],
            dest: "dist/assets/",
          },
          {
            expand: true,
            cwd: "src",
            src: ["img/farm-cles/*"],
            dest: "dist/assets/",
          },
          {
            expand: false,
            src: ["src/index.html"],
            dest: "dist/index.html",
            filter: "isFile",
          },
          {
            expand: false,
            src: ["src/twitch-credits.html"],
            dest: "dist/twitch-credits.html",
            filter: "isFile",
          },
        ],
      },
    },

    sprite: {
      decosicons: {
        src: "src/img/guilds/decorations/icons/*.png",
        dest: "dist/assets/img/guilds/decorations/icons.png",
        destCss: "src/sass/_guilds-decorations-icons.scss",
        cssTemplate: "src/tpl/guilds-decorations-icons.handlebars",
        imgPath: "/assets/img/guilds/decorations/icons.png",
        padding: 3,
      },
      navigationfolders: {
        src: "src/img/navigation/folders/*.png",
        dest: "dist/assets/img/navigation-folders.png",
        destCss: "src/sass/_navigation-folders.scss",
        cssTemplate: "src/tpl/navigation-folders.handlebars",
        imgPath: "/assets/img/navigation-folders.png",
        padding: 3,
      },
      navigationpages: {
        src: "src/img/navigation/pages/*.png",
        dest: "dist/assets/img/navigation-pages.png",
        destCss: "src/sass/_navigation-pages.scss",
        cssTemplate: "src/tpl/navigation-pages.handlebars",
        imgPath: "/assets/img/navigation-pages.png",
        padding: 3,
      },
      megamenu: {
        src: "src/img/megamenu/*.png",
        dest: "dist/assets/img/megamenu.png",
        destCss: "src/sass/megamenu.scss",
        cssTemplate: "src/tpl/megamenu.handlebars",
        imgPath: "/assets/img/megamenu.png",
        pading: 3,
      },
    },

    clean: [
      "dist/assets/css/*",
      "dist/assets/img/*",
      "dist/assets/js/*",
      "dist/documentation/*",
      "dist/*.html",
      "dist/*.css",
      "dist/*.map",
      "dist/*.js",
    ],
  });

  grunt.loadNpmTasks("grunt-contrib-uglify");
  grunt.loadNpmTasks("grunt-contrib-watch");
  grunt.loadNpmTasks("grunt-import");
  grunt.loadNpmTasks("grunt-contrib-copy");
  grunt.loadNpmTasks("grunt-spritesmith");
  grunt.loadNpmTasks("grunt-contrib-clean");
  grunt.loadNpmTasks("grunt-sass");

  grunt.registerTask("default", ["watch"]);
  grunt.registerTask("build", [
    "clean",
    "sprite",
    "sass",
    "import",
    "uglify",
    "copy",
  ]);
  grunt.registerTask("test", ["sprite", "sass", "import", "uglify", "copy"]);
  // grunt.registerTask('build', ['sass', 'import', 'uglify', 'copy', 'sprites']);
};
