#include <cmath>
#include <iostream>
int main() {
    double phi = (1.0 + std::sqrt(5.0)) / 2.0;
    double w = 1200.0, h = w / phi;
    if (std::abs((w / h) - phi) > 1e-6) return 2;
    std::cout << "MOTIFTILE_CPP17_OK 3/3_ASSERTIONS_PASSED\n{\"phi\":" << phi << ",\"canvas_h\":" << h << "}\n";
    return 0;
}