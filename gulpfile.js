const replace = require('gulp-replace');
const { src, dest } = require('gulp');

/**
 * Bootstrap 4 to Bootstrap 5 Migration Tool for ClojureScript
 * Options that may be set via cli flags
 * For example:
 * `npx gulp migrate  --src "./src-dir" --overwrite --verbose` */
const DEFAULT_OPTIONS = {
  /** string that will be passed to the gulp {@link src} function */
  src: './src',
  /** string that will be passed to the gulp {@link dest} function */
  dest: `./`,
  /** overwrite the existing files in place. **Cannot be used with --dest flag** */
  overwrite: true,
  /** print the path of each generated / modified file to the console */
  verbose: true,
  /** Default glob for files to search in. Default: Search all ClojureScript files recursively */
  defaultFileGlob: '**/*.cljs',
};

async function migrate(cb) {
  const options = parseArgs();

  console.log(options);
  // process.exit(0)

  let dataAttrChanged = 0;
  let cssClassChanged = 0;

  return (
    /** when overwrite flag is true, set base option */
    src([`${options.src}/${options.defaultFileGlob}`], { base: options.overwrite ? './' : undefined })
      // Data attributes - migrate data-* to data-bs-*
      .pipe(
        replace(
          /:data-(animation|autohide|backdrop|boundary|container|content|custom-class|delay|dismiss|display|html|interval|keyboard|method|offset|pause|placement|popper-config|reference|ride|selector|slide(-to)?|target|template|title|toggle|touch|trigger|wrap)/g,
          function (match, p1) {
            if (p1 === 'toggle' && match.includes(':data-bs-toggle"')) {
              return match;
            }
            dataAttrChanged++;
            return ':data-bs-' + p1;
          }
        )
      )
      .pipe(
        replace(/:data-toggle/g, function () {
          dataAttrChanged++;
          return ':data-bs-toggle';
        })
      )
      // Badge classes
      .pipe(
        replace(/\b\.badge-danger\b/g, function () {
          cssClassChanged++;
          return '.text-bg-danger';
        })
      )
      .pipe(
        replace(/\b\.badge-dark\b/g, function () {
          cssClassChanged++;
          return '.text-bg-dark';
        })
      )
      .pipe(
        replace(/\b\.badge-info\b/g, function () {
          cssClassChanged++;
          return '.text-bg-info';
        })
      )
      .pipe(
        replace(/\b\.badge-light\b/g, function () {
          cssClassChanged++;
          return '.text-bg-light';
        })
      )
      .pipe(
        replace(/\b\.badge-pill\b/g, function () {
          cssClassChanged++;
          return '.rounded-pill';
        })
      )
      .pipe(
        replace(/\b\.badge-primary\b/g, function () {
          cssClassChanged++;
          return '.text-bg-primary';
        })
      )
      .pipe(
        replace(/\b\.badge-secondary\b/g, function () {
          cssClassChanged++;
          return '.text-bg-secondary';
        })
      )
      .pipe(
        replace(/\b\.badge-success\b/g, function () {
          cssClassChanged++;
          return '.text-bg-success';
        })
      )
      .pipe(
        replace(/\b\.badge-warning\b/g, function () {
          cssClassChanged++;
          return '.text-bg-warning';
        })
      )
      // Border classes
      .pipe(
        replace(/\b\.border-left\b/g, function () {
          cssClassChanged++;
          return '.border-start';
        })
      )
      .pipe(
        replace(/\b\.border-right\b/g, function () {
          cssClassChanged++;
          return '.border-end';
        })
      )
      // Button close
      .pipe(
        replace(/\b\.close\b/g, function () {
          cssClassChanged++;
          return '.btn-close';
        })
      )
      // Form control classes
      .pipe(
        replace(/\b\.custom-control-input\b/g, function () {
          cssClassChanged++;
          return '.form-check-input';
        })
      )
      .pipe(
        replace(/\b\.custom-control-label\b/g, function () {
          cssClassChanged++;
          return '.form-check-label';
        })
      )
      .pipe(
        replace(/\b\.custom-control\.custom-checkbox\b/g, function () {
          cssClassChanged++;
          return '.form-check';
        })
      )
      .pipe(
        replace(/\b\.custom-control\.custom-radio\b/g, function () {
          cssClassChanged++;
          return '.form-check';
        })
      )
      .pipe(
        replace(/\b\.custom-file-input\b/g, function () {
          cssClassChanged++;
          return '.form-control';
        })
      )
      .pipe(
        replace(/\b\.custom-file-label\b/g, function () {
          cssClassChanged++;
          return '.form-label';
        })
      )
      .pipe(
        replace(/\b\.custom-range\b/g, function () {
          cssClassChanged++;
          return '.form-range';
        })
      )
      .pipe(
        replace(/\b\.custom-select-sm\b/g, function () {
          cssClassChanged++;
          return '.form-select-sm';
        })
      )
      .pipe(
        replace(/\b\.custom-select-lg\b/g, function () {
          cssClassChanged++;
          return '.form-select-lg';
        })
      )
      .pipe(
        replace(/\b\.custom-select\b/g, function () {
          cssClassChanged++;
          return '.form-select';
        })
      )
      .pipe(
        replace(/\b\.custom-control\.custom-switch\b/g, function () {
          cssClassChanged++;
          return '.form-check.form-switch';
        })
      )
      // Dropdown menu alignment
      .pipe(
        replace(/\b\.dropdown-menu-left\b/g, function () {
          cssClassChanged++;
          return '.dropdown-menu-start';
        })
      )
      .pipe(
        replace(/\b\.dropdown-menu-sm-left\b/g, function () {
          cssClassChanged++;
          return '.dropdown-menu-sm-start';
        })
      )
      .pipe(
        replace(/\b\.dropdown-menu-md-left\b/g, function () {
          cssClassChanged++;
          return '.dropdown-menu-md-start';
        })
      )
      .pipe(
        replace(/\b\.dropdown-menu-lg-left\b/g, function () {
          cssClassChanged++;
          return '.dropdown-menu-lg-start';
        })
      )
      .pipe(
        replace(/\b\.dropdown-menu-xl-left\b/g, function () {
          cssClassChanged++;
          return '.dropdown-menu-xl-start';
        })
      )
      .pipe(
        replace(/\b\.dropdown-menu-right\b/g, function () {
          cssClassChanged++;
          return '.dropdown-menu-end';
        })
      )
      .pipe(
        replace(/\b\.dropdown-menu-sm-right\b/g, function () {
          cssClassChanged++;
          return '.dropdown-menu-sm-end';
        })
      )
      .pipe(
        replace(/\b\.dropdown-menu-md-right\b/g, function () {
          cssClassChanged++;
          return '.dropdown-menu-md-end';
        })
      )
      .pipe(
        replace(/\b\.dropdown-menu-lg-right\b/g, function () {
          cssClassChanged++;
          return '.dropdown-menu-lg-end';
        })
      )
      .pipe(
        replace(/\b\.dropdown-menu-xl-right\b/g, function () {
          cssClassChanged++;
          return '.dropdown-menu-xl-end';
        })
      )
      // Dropdown direction
      .pipe(
        replace(/\b\.dropleft\b/g, function () {
          cssClassChanged++;
          return '.dropstart';
        })
      )
      .pipe(
        replace(/\b\.dropright\b/g, function () {
          cssClassChanged++;
          return '.dropend';
        })
      )
      // Float classes
      .pipe(
        replace(/\b\.float-left\b/g, function () {
          cssClassChanged++;
          return '.float-start';
        })
      )
      .pipe(
        replace(/\b\.float-sm-left\b/g, function () {
          cssClassChanged++;
          return '.float-sm-start';
        })
      )
      .pipe(
        replace(/\b\.float-md-left\b/g, function () {
          cssClassChanged++;
          return '.float-md-start';
        })
      )
      .pipe(
        replace(/\b\.float-lg-left\b/g, function () {
          cssClassChanged++;
          return '.float-lg-start';
        })
      )
      .pipe(
        replace(/\b\.float-xl-left\b/g, function () {
          cssClassChanged++;
          return '.float-xl-start';
        })
      )
      .pipe(
        replace(/\b\.float-right\b/g, function () {
          cssClassChanged++;
          return '.float-end';
        })
      )
      .pipe(
        replace(/\b\.float-sm-right\b/g, function () {
          cssClassChanged++;
          return '.float-sm-end';
        })
      )
      .pipe(
        replace(/\b\.float-md-right\b/g, function () {
          cssClassChanged++;
          return '.float-md-end';
        })
      )
      .pipe(
        replace(/\b\.float-lg-right\b/g, function () {
          cssClassChanged++;
          return '.float-lg-end';
        })
      )
      .pipe(
        replace(/\b\.float-xl-right\b/g, function () {
          cssClassChanged++;
          return '.float-xl-end';
        })
      )
      // Font/text styling
      .pipe(
        replace(/\b\.font-italic\b/g, function () {
          cssClassChanged++;
          return '.fst-italic';
        })
      )
      .pipe(
        replace(/\b\.font-weight-bold\b/g, function () {
          cssClassChanged++;
          return '.fw-bold';
        })
      )
      .pipe(
        replace(/\b\.font-weight-bolder\b/g, function () {
          cssClassChanged++;
          return '.fw-bolder';
        })
      )
      .pipe(
        replace(/\b\.font-weight-light\b/g, function () {
          cssClassChanged++;
          return '.fw-light';
        })
      )
      .pipe(
        replace(/\b\.font-weight-lighter\b/g, function () {
          cssClassChanged++;
          return '.fw-lighter';
        })
      )
      .pipe(
        replace(/\b\.font-weight-normal\b/g, function () {
          cssClassChanged++;
          return '.fw-normal';
        })
      )
      // Form group and layout
      .pipe(
        replace(/\b\.form-control-file\b/g, function () {
          cssClassChanged++;
          return '.form-control';
        })
      )
      .pipe(
        replace(/\b\.form-control-range\b/g, function () {
          cssClassChanged++;
          return '.form-range';
        })
      )
      .pipe(
        replace(/\b\.form-group\b/g, function () {
          cssClassChanged++;
          return '.mb-3';
        })
      )
      .pipe(
        replace(/\b\.form-inline\b/g, function () {
          cssClassChanged++;
          return '.d-flex align-items-center';
        })
      )
      .pipe(
        replace(/\b\.form-row\b/g, function () {
          cssClassChanged++;
          return '.row';
        })
      )
      // Jumbotron
      .pipe(
        replace(/\b\.jumbotron-fluid\b/g, function () {
          cssClassChanged++;
          return '.rounded-0 px-0';
        })
      )
      .pipe(
        replace(/\b\.jumbotron\b/g, function () {
          cssClassChanged++;
          return '.bg-light mb-4 rounded-2 py-5 px-3';
        })
      )
      // Media object
      .pipe(
        replace(/\b\.media-body\b/g, function () {
          cssClassChanged++;
          return '.flex-grow-1';
        })
      )
      .pipe(
        replace(/\b\.media\b/g, function () {
          cssClassChanged++;
          return '.d-flex';
        })
      )
      // Margin/padding left/right
      .pipe(
        replace(/\b\.ml-\b/g, function () {
          cssClassChanged++;
          return '.ms-';
        })
      )
      .pipe(
        replace(/\b\.ml-n\b/g, function () {
          cssClassChanged++;
          return '.ms-n';
        })
      )
      .pipe(
        replace(/\b\.mr-\b/g, function () {
          cssClassChanged++;
          return '.me-';
        })
      )
      .pipe(
        replace(/\b\.mr-n\b/g, function () {
          cssClassChanged++;
          return '.me-n';
        })
      )
      // Grid gutters
      .pipe(
        replace(/\b\.no-gutters\b/g, function () {
          cssClassChanged++;
          return '.g-0';
        })
      )
      // Padding left/right
      .pipe(
        replace(/\b\.pl-\b/g, function () {
          cssClassChanged++;
          return '.ps-';
        })
      )
      .pipe(
        replace(/\b\.pr-\b/g, function () {
          cssClassChanged++;
          return '.pe-';
        })
      )
      // Utility classes
      .pipe(
        replace(/\b\.pre-scrollable\b/g, function () {
          cssClassChanged++;
          return '.overflow-y-scroll';
        })
      )
      // Responsive embed/ratio
      .pipe(
        replace(/\b\.embed-responsive-item\b/g, function () {
          cssClassChanged++;
          return '.';
        })
      )
      .pipe(
        replace(/\b\.embed-responsive-16by9\b/g, function () {
          cssClassChanged++;
          return '.ratio-16x9';
        })
      )
      .pipe(
        replace(/\b\.embed-responsive-1by1\b/g, function () {
          cssClassChanged++;
          return '.ratio-1x1';
        })
      )
      .pipe(
        replace(/\b\.embed-responsive-21by9\b/g, function () {
          cssClassChanged++;
          return '.ratio-21x9';
        })
      )
      .pipe(
        replace(/\b\.embed-responsive-4by3\b/g, function () {
          cssClassChanged++;
          return '.ratio-4x3';
        })
      )
      .pipe(
        replace(/\b\.embed-responsive\b/g, function () {
          cssClassChanged++;
          return '.ratio';
        })
      )
      // Rounded corners
      .pipe(
        replace(/\b\.rounded-left\b/g, function () {
          cssClassChanged++;
          return '.rounded-start';
        })
      )
      .pipe(
        replace(/\b\.rounded-lg\b/g, function () {
          cssClassChanged++;
          return '.rounded-3';
        })
      )
      .pipe(
        replace(/\b\.rounded-right\b/g, function () {
          cssClassChanged++;
          return '.rounded-end';
        })
      )
      .pipe(
        replace(/\b\.rounded-sm\b/g, function () {
          cssClassChanged++;
          return '.rounded-1';
        })
      )
      // Screen reader only
      .pipe(
        replace(/\b\.sr-only\.sr-only-focusable\b/g, function () {
          cssClassChanged++;
          return '.visually-hidden-focusable';
        })
      )
      .pipe(
        replace(/\b\.sr-only-focusable\b/g, function () {
          cssClassChanged++;
          return '.visually-hidden-focusable';
        })
      )
      .pipe(
        replace(/\b\.sr-only\b/g, function () {
          cssClassChanged++;
          return '.visually-hidden';
        })
      )
      // Text utilities
      .pipe(
        replace(/\b\.text-hide\b/g, function () {
          cssClassChanged++;
          return '.d-none';
        })
      )
      .pipe(
        replace(/\b\.text-left\b/g, function () {
          cssClassChanged++;
          return '.text-start';
        })
      )
      .pipe(
        replace(/\b\.text-sm-left\b/g, function () {
          cssClassChanged++;
          return '.text-sm-start';
        })
      )
      .pipe(
        replace(/\b\.text-md-left\b/g, function () {
          cssClassChanged++;
          return '.text-md-start';
        })
      )
      .pipe(
        replace(/\b\.text-lg-left\b/g, function () {
          cssClassChanged++;
          return '.text-lg-start';
        })
      )
      .pipe(
        replace(/\b\.text-xl-left\b/g, function () {
          cssClassChanged++;
          return '.text-xl-start';
        })
      )
      .pipe(
        replace(/\b\.text-right\b/g, function () {
          cssClassChanged++;
          return '.text-end';
        })
      )
      .pipe(
        replace(/\b\.text-sm-right\b/g, function () {
          cssClassChanged++;
          return '.text-sm-end';
        })
      )
      .pipe(
        replace(/\b\.text-md-right\b/g, function () {
          cssClassChanged++;
          return '.text-md-end';
        })
      )
      .pipe(
        replace(/\b\.text-lg-right\b/g, function () {
          cssClassChanged++;
          return '.text-lg-end';
        })
      )
      .pipe(
        replace(/\b\.text-xl-right\b/g, function () {
          cssClassChanged++;
          return '.text-xl-end';
        })
      )
      .pipe(
        replace(/\b\.text-monospace\b/g, function () {
          cssClassChanged++;
          return '.font-monospace';
        })
      )
      .pipe(dest(options.dest))
      .on('data', (data) => {
        if (options.verbose) {
          console.log(`Wrote file: ${data.path}`);
        }
      })
      .on('end', function () {
        console.log(`Completed! Changed ${cssClassChanged} CSS class names and ${dataAttrChanged} data-attributes.`);
        cb();
      })
  );
}

/** parses cli args array and return an options object */
function parseArgs() {
  const options = Object.assign({}, DEFAULT_OPTIONS);

  const argv = process.argv;
  argv.forEach((flag, i) => {
    const value = argv[i + 1];
    switch (flag) {
      case '--src': {
        options.src = value;
        break;
      }
      case '--dest': {
        options.dest = value;
        break;
      }
      case '--glob': {
        options.defaultFileGlob = value;
        break;
      }
      case '--overwrite': {
        options.overwrite = true;
        options.dest = './';
        if (argv.includes('--dest')) {
          throw new Error('Cannot use --overwrite and --dest options together.');
        }
        break;
      }
      case '--verbose': {
        options.verbose = true;
        break;
      }

      default:
        break;
    }
  });
  return options;
}

exports.migrate = migrate;
